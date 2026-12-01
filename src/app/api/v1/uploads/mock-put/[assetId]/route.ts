import { NextRequest, NextResponse } from 'next/server';

export async function PUT(
  _req: NextRequest,
  context: { params: Promise<{ assetId: string }> }
) {
  const { assetId } = await context.params;
  return NextResponse.json({ status: 'uploaded', assetId }, { status: 200 });
}
