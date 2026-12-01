import crypto from 'node:crypto';
import type { RfqSubmissionInput } from '@/lib/validation';

export interface StoredCadAsset {
  assetId: string;
  filename: string;
  mimeType: string;
  byteSize: number;
  storageKey: string;
  verifiedKey: string | null;
  scanStatus: 'pending' | 'clean';
  sha256: string | null;
  createdAt: string;
}

export interface StoredRfqRecord {
  rfqId: string;
  ndaReceiptId: string;
  ndaTimestampUtc: string;
  assignedDesk: string;
  phoneE164: string;
  ipHash: string;
  payload: RfqSubmissionInput;
  outboxEvents: string[];
  createdAt: string;
}

interface ArkaStore {
  rfqs: Map<string, StoredRfqRecord>;
  assets: Map<string, StoredCadAsset>;
  idempotency: Map<string, { status: number; body: Record<string, unknown> }>;
}

const globalForArka = globalThis as typeof globalThis & {
  __arkaStore?: ArkaStore;
};

function getStore(): ArkaStore {
  if (!globalForArka.__arkaStore) {
    globalForArka.__arkaStore = {
      rfqs: new Map(),
      assets: new Map(),
      idempotency: new Map(),
    };
  }
  return globalForArka.__arkaStore;
}

export function getIdempotentRfq(key: string | null) {
  if (!key) return null;
  return getStore().idempotency.get(key) ?? null;
}

export function setIdempotentRfq(key: string | null, status: number, body: Record<string, unknown>) {
  if (!key) return;
  getStore().idempotency.set(key, { status, body });
}

export function createCadUploadAsset(params: {
  filename: string;
  mimeType: string;
  byteSize: number;
}): StoredCadAsset {
  const store = getStore();
  const assetId = crypto.randomUUID();
  const safeName = params.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  const asset: StoredCadAsset = {
    assetId,
    filename: params.filename,
    mimeType: params.mimeType || 'application/octet-stream',
    byteSize: params.byteSize,
    storageKey: `quarantine/nda-cad/${assetId}/${safeName}`,
    verifiedKey: null,
    scanStatus: 'pending',
    sha256: null,
    createdAt: new Date().toISOString(),
  };
  store.assets.set(assetId, asset);
  return asset;
}

export function completeCadUploadAsset(assetId: string, sha256?: string): StoredCadAsset | null {
  const store = getStore();
  const existing = store.assets.get(assetId);
  if (!existing) return null;
  const safeName = existing.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
  existing.scanStatus = 'clean';
  existing.verifiedKey = `verified/nda-cad/${assetId}/${safeName}`;
  existing.sha256 =
    sha256 || crypto.createHash('sha256').update(`${assetId}:${safeName}`).digest('hex');
  store.assets.set(assetId, existing);
  return existing;
}

export function persistRfqSubmission(params: {
  payload: RfqSubmissionInput;
  phoneE164: string;
  ipHash: string;
}): StoredRfqRecord {
  const store = getStore();
  const now = new Date().toISOString();
  const rfqId = `ARKA-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
  const ndaReceiptId = `NDA-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;

  const assignedDesk =
    params.payload.country === 'US'
      ? 'USA Mechanical Pre-Sales + Assigned US Partner Desk (EST/PST)'
      : params.payload.country === 'EU' || params.payload.country === 'UK'
        ? 'Europe Mechanical Pre-Sales + Assigned EU/UK Partner Desk (CET/GMT)'
        : 'India Central Engineering Desk (IST)';

  const outboxEvents = [
    'nda_pdf_receipt',
    'presales_mech_alert_15m',
    'crm_b2b_sync',
    ...(params.payload.gdprMarketingOptIn ? ['b2b_capabilities_drip'] : []),
  ];

  const record: StoredRfqRecord = {
    rfqId,
    ndaReceiptId,
    ndaTimestampUtc: now,
    assignedDesk,
    phoneE164: params.phoneE164,
    ipHash: params.ipHash,
    payload: params.payload,
    outboxEvents,
    createdAt: now,
  };

  store.rfqs.set(rfqId, record);
  return record;
}
