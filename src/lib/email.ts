import type { StoredRfqRecord } from '@/lib/rfq-repository';
import { ARKA_BRAND } from '@/lib/arka-data';

export interface EmailSendResult {
  sent: boolean;
  provider: 'resend' | 'unconfigured';
  internalId?: string;
  clientId?: string;
  error?: string;
}

/**
 * Sends automated NDA quotation notifications via Resend REST API when
 * `RESEND_API_KEY` is configured in environment variables.
 */
export async function sendRfqNotifications(record: StoredRfqRecord): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, provider: 'unconfigured' };
  }

  const notifyTo = process.env.RFQ_NOTIFY_EMAIL?.trim() || ARKA_BRAND.email;
  const fromAddress =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${ARKA_BRAND.name} <onboarding@resend.dev>`;

  const fileListHtml =
    record.payload.files.length > 0
      ? record.payload.files
          .map(
            (f) =>
              `<li><strong>${escapeHtml(f.filename)}</strong> (${Math.round(f.byteSize / 1024)} KB) — Asset ID: <code>${escapeHtml(f.assetId ?? 'pending')}</code></li>`
          )
          .join('')
      : '<li>No CAD files attached</li>';

  const internalHtml = `
    <h2>New Quotation Request — ${escapeHtml(record.rfqId)}</h2>
    <p><strong>NDA Receipt ID:</strong> ${escapeHtml(record.ndaReceiptId)} (${escapeHtml(record.ndaTimestampUtc)})</p>
    <p><strong>Assigned Desk:</strong> ${escapeHtml(record.assignedDesk)}</p>
    <hr />
    <p><strong>Name:</strong> ${escapeHtml(record.payload.fullName)}</p>
    <p><strong>Company:</strong> ${escapeHtml(record.payload.companyName)}</p>
    <p><strong>Work Email:</strong> ${escapeHtml(record.payload.workEmail)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(record.phoneE164)} (${escapeHtml(record.payload.country)})</p>
    <p><strong>Engagement Model:</strong> ${escapeHtml(record.payload.engagementModel)}</p>
    <p><strong>CAD Platform:</strong> ${escapeHtml(record.payload.cadPlatform)}</p>
    <p><strong>Standard:</strong> ${escapeHtml(record.payload.gdntStandard ?? 'N/A')}</p>
    <p><strong>Turnaround:</strong> ${escapeHtml(record.payload.turnaroundWindow ?? 'N/A')}</p>
    <p><strong>Project Summary:</strong><br/>${escapeHtml(record.payload.projectSummary).replace(/\n/g, '<br/>')}</p>
    <h3>Uploaded CAD Files</h3>
    <ul>${fileListHtml}</ul>
  `;

  const clientHtml = `
    <h2>Quotation Request Received — ${escapeHtml(record.rfqId)}</h2>
    <p>Dear ${escapeHtml(record.payload.fullName)},</p>
    <p>Thank you for contacting <strong>${ARKA_BRAND.legalName}</strong>. Your inquiry and Mutual NDA acceptance have been logged.</p>
    <ul>
      <li><strong>Reference ID:</strong> ${escapeHtml(record.rfqId)}</li>
      <li><strong>Mutual NDA Receipt ID:</strong> ${escapeHtml(record.ndaReceiptId)}</li>
      <li><strong>Timestamp (UTC):</strong> ${escapeHtml(record.ndaTimestampUtc)}</li>
    </ul>
    <p>Our engineering desk will review your requirements and follow up with project-specific scope and quotation details before engagement.</p>
    <p>Best regards,<br/>${ARKA_BRAND.legalName}<br/>${ARKA_BRAND.email} · ${ARKA_BRAND.phoneDisplay}</p>
  `;

  try {
    const [internalRes, clientRes] = await Promise.all([
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [notifyTo],
          reply_to: record.payload.workEmail,
          subject: `[Quotation ${record.rfqId}] ${record.payload.companyName} — ${record.payload.cadPlatform}`,
          html: internalHtml,
        }),
      }),
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [record.payload.workEmail],
          reply_to: notifyTo,
          subject: `Mutual NDA & Quotation Receipt (${record.rfqId}) — Arka Engineering Solutions`,
          html: clientHtml,
        }),
      }),
    ]);

    const internalJson = (await internalRes.json().catch(() => ({}))) as { id?: string; message?: string };
    const clientJson = (await clientRes.json().catch(() => ({}))) as { id?: string; message?: string };

    if (!internalRes.ok) {
      return {
        sent: false,
        provider: 'resend',
        error: internalJson.message || `Resend HTTP ${internalRes.status}`,
      };
    }

    return {
      sent: true,
      provider: 'resend',
      internalId: internalJson.id,
      clientId: clientJson.id,
    };
  } catch (err) {
    return {
      sent: false,
      provider: 'resend',
      error: err instanceof Error ? err.message : 'Unknown email error',
    };
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
