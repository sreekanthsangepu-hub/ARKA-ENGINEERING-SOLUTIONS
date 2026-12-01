import crypto from 'node:crypto';

const DEV_NONCE_FALLBACK = 'arka-dev-form-nonce-secret-2026';

function getNonceSecret(): string {
  return process.env.FORM_NONCE_SECRET || DEV_NONCE_FALLBACK;
}

export function issueFormNonce(nowMs = Date.now()): string {
  const ts = String(nowMs);
  const sig = crypto.createHmac('sha256', getNonceSecret()).update(ts).digest('hex');
  return `${ts}.${sig}`;
}

export function verifyFormNonce(raw: string | undefined): { ok: boolean; reason?: string } {
  if (!raw) {
    return { ok: process.env.STRICT_FORM_NONCE !== 'true' };
  }

  let tsStr = raw;
  if (raw.includes('.')) {
    const [tsPart, sigPart] = raw.split('.');
    if (!tsPart || !sigPart) {
      return { ok: false, reason: 'Malformed form nonce' };
    }
    const expectedSig = crypto.createHmac('sha256', getNonceSecret()).update(tsPart).digest('hex');
    const a = Buffer.from(sigPart, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { ok: false, reason: 'Invalid form nonce signature' };
    }
    tsStr = tsPart;
  } else if (process.env.STRICT_FORM_NONCE === 'true') {
    return { ok: false, reason: 'Unsigned form timestamp rejected' };
  }

  const issuedMs = Number(tsStr);
  const elapsedMs = Date.now() - issuedMs;
  if (!Number.isFinite(issuedMs) || elapsedMs < 2500 || elapsedMs > 2 * 60 * 60 * 1000) {
    return { ok: false, reason: 'Form session expired or submitted too quickly. Please refresh.' };
  }
  return { ok: true };
}

interface RateBucket {
  timestamps: number[];
}

const globalForRate = globalThis as typeof globalThis & {
  __arkaRateBuckets?: Map<string, RateBucket>;
};

function getRateMap(): Map<string, RateBucket> {
  if (!globalForRate.__arkaRateBuckets) {
    globalForRate.__arkaRateBuckets = new Map<string, RateBucket>();
  }
  return globalForRate.__arkaRateBuckets;
}

export function checkRateLimit(
  bucketKey: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const map = getRateMap();
  const now = Date.now();
  const cutoff = now - windowMs;

  const bucket = map.get(bucketKey) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    map.set(bucketKey, bucket);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  bucket.timestamps.push(now);
  map.set(bucketKey, bucket);
  return {
    allowed: true,
    remaining: Math.max(0, limit - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}

export function normalizeStringsDeep(value: unknown): unknown {
  if (typeof value === 'string') {
    return value.normalize('NFKC').trim();
  }
  if (Array.isArray(value)) {
    return value.map(normalizeStringsDeep);
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeStringsDeep(v);
    }
    return out;
  }
  return value;
}

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string | null
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return process.env.NODE_ENV !== 'production';
  }
  if (!token) return false;

  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  if (remoteIp) form.set('remoteip', remoteIp);

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) return false;
  const data = (await res.json()) as { success?: boolean };
  return Boolean(data.success);
}

export function getClientIp(headers: Headers): string {
  return headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
}

export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip).digest('hex');
}
