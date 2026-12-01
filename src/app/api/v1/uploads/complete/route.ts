import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { completeCadUploadAsset } from '@/lib/rfq-repository';

const completeSchema = z.object({
  assetId: z.string().uuid(),
  sha256: z.string().length(64).optional(),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ status: 'error', message: 'Invalid JSON body' }, { status: 400 });
  }

  const parsed = completeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { status: 'error', message: 'Invalid assetId', errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const completed = completeCadUploadAsset(parsed.data.assetId, parsed.data.sha256);
  if (!completed) {
    return NextResponse.json({ status: 'error', message: 'CAD asset not found' }, { status: 404 });
  }

  return NextResponse.json(
    {
      assetId: completed.assetId,
      scanStatus: completed.scanStatus,
      verifiedKey: completed.verifiedKey,
      sha256: completed.sha256,
    },
    { status: 200 }
  );
}
