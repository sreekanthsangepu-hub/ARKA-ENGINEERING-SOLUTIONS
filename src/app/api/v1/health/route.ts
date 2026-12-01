import { NextResponse } from 'next/server';
import { issueFormNonce } from '@/lib/security';

export async function GET() {
  return NextResponse.json(
    {
      status: 'ok',
      service: 'arka-engineering',
      version: '0.1.0',
      formNonce: issueFormNonce(),
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
