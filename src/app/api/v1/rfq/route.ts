import { NextRequest, NextResponse } from 'next/server';
import { normalizePhoneToE164, rfqSubmissionSchema } from '@/lib/validation';
import {
  checkRateLimit,
  getClientIp,
  hashIp,
  normalizeStringsDeep,
  verifyFormNonce,
  verifyTurnstileToken,
} from '@/lib/security';
import {
  getIdempotentRfq,
  persistRfqSubmission,
  setIdempotentRfq,
} from '@/lib/rfq-repository';
import { sendRfqNotifications } from '@/lib/email';

export async function POST(req: NextRequest) {
  const idempotencyKey = req.headers.get('idempotency-key');
  const cached = getIdempotentRfq(idempotencyKey);
  if (cached) {
    return NextResponse.json(cached.body, { status: cached.status });
  }

  const ip = getClientIp(req.headers);
  const ipRate = checkRateLimit(`rfq:ip:${ip}`, 5, 10 * 60 * 1000);
  if (!ipRate.allowed) {
    return NextResponse.json(
      { status: 'error', message: 'Too many RFQ requests. Please try again in a few minutes.' },
      { status: 429, headers: { 'Retry-After': String(ipRate.retryAfterSeconds) } }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ status: 'error', message: 'Invalid JSON body' }, { status: 400 });
  }

  const normalized = normalizeStringsDeep(rawBody);
  const parsed = rfqSubmissionSchema.safeParse(normalized);

  if (!parsed.success) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'Validation failed',
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // 1. Honeypot silent trap
  if (
    (data.company_fax_number && data.company_fax_number.length > 0) ||
    (data.website_url && data.website_url.length > 0)
  ) {
    return NextResponse.json({ status: 'accepted', message: 'RFQ queued.' }, { status: 202 });
  }

  // 2. HMAC Timing Nonce verification
  const nonceCheck = verifyFormNonce(data.formIssuedAt);
  if (!nonceCheck.ok) {
    return NextResponse.json({ status: 'error', message: nonceCheck.reason }, { status: 400 });
  }

  // 3. Cloudflare Turnstile verification
  const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
  if (!turnstileOk) {
    return NextResponse.json(
      { status: 'error', message: 'Anti-bot verification failed.' },
      { status: 403 }
    );
  }

  // 4. Normalize E.164 phone
  const phoneE164 = normalizePhoneToE164(data.phone, data.country);
  if (!phoneE164) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid phone number for selected region' },
      { status: 400 }
    );
  }

  // 5. Persist NDA-protected RFQ & outbox events
  const record = persistRfqSubmission({
    payload: data,
    phoneE164,
    ipHash: hashIp(ip),
  });

  // 6. Send automated email notifications (Resend) when RESEND_API_KEY is configured
  const emailResult = await sendRfqNotifications(record);

  const responseBody = {
    status: 'created',
    rfqId: record.rfqId,
    ndaReceiptId: record.ndaReceiptId,
    ndaTimestampUtc: record.ndaTimestampUtc,
    assignedDesk: record.assignedDesk,
    phoneE164: record.phoneE164,
    fileCount: data.files.length,
    outboxEvents: record.outboxEvents,
    emailDispatched: emailResult.sent,
  };

  setIdempotentRfq(idempotencyKey, 201, responseBody);
  return NextResponse.json(responseBody, { status: 201 });
}
