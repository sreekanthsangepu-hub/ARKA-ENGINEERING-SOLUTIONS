import { NextRequest, NextResponse } from 'next/server';
import { uploadPresignSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp, normalizeStringsDeep } from '@/lib/security';
import { createCadUploadAsset } from '@/lib/rfq-repository';

export async function POST(req: NextRequest) {
  const ip = getClientIp(req.headers);
  const rate = checkRateLimit(`arka:presign:${ip}`, 20, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { status: 'error', message: 'Upload rate limit exceeded. Try again shortly.' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ status: 'error', message: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = uploadPresignSchema.safeParse(normalizeStringsDeep(body));
  if (!parsed.success) {
    return NextResponse.json(
      {
        status: 'error',
        message: 'CAD file rejected by validation policy',
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const asset = createCadUploadAsset(parsed.data);

  return NextResponse.json(
    {
      assetId: asset.assetId,
      uploadUrl: `/api/v1/uploads/mock-put/${asset.assetId}`,
      method: 'PUT',
      headers: {
        'Content-Type': asset.mimeType,
      },
      storageKey: asset.storageKey,
      expiresIn: 300,
    },
    { status: 200 }
  );
}
