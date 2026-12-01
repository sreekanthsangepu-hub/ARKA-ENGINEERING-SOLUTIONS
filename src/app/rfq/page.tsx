import type { Metadata } from 'next';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { ARKA_BRAND } from '@/lib/arka-data';
import { NdaCadRfqForm, type NdaCadRfqFormProps } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'NDA-Protected CAD RFQ & File Upload | Arka Engineering Solutions',
  description:
    'Upload .STEP, .IGES, .SLDPRT, .SLDASM, .DWG, .DXF, or .PDF drawings under Mutual NDA protection and receive an itemised quote with query sheet.',
};

interface RfqPageProps {
  searchParams: Promise<{
    service?: string;
    country?: string;
    engagement?: string;
  }>;
}

function normalizeCountry(raw?: string): NdaCadRfqFormProps['defaultCountry'] {
  if (raw === 'US' || raw === 'EU' || raw === 'UK' || raw === 'IN') {
    return raw;
  }
  return 'US';
}

function normalizeEngagement(raw?: string): NdaCadRfqFormProps['defaultEngagement'] {
  if (
    raw === 'pilot_project' ||
    raw === 'dedicated_cad_seat' ||
    raw === 'concept_to_manufacturing'
  ) {
    return raw;
  }
  return 'pilot_project';
}

export default async function RfqPage({ searchParams }: RfqPageProps) {
  const params = await searchParams;

  return (
    <>
      <section className="bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Mutual NDA Gated Intake · {ARKA_BRAND.responseSla}</span>
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Submit CAD Package &amp; Request NDA Engineering Quote
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                Every upload requires explicit Mutual NDA acceptance, issues an instant timestamped
                NDA Receipt ID, and routes directly to a senior mechanical lead.
              </p>
            </div>

            <div className="rounded-xl border border-white/15 bg-[#11223A] p-4 text-xs text-[#CBD5E1]">
              <p className="flex items-center gap-2 font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                <span>Accepted Formats (&le; 50 MB each)</span>
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-[#93C5FD]">
                .STEP · .STP · .IGES · .IGS · .SLDPRT · .SLDASM · .DWG · .DXF · .PDF
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <NdaCadRfqForm
                defaultServiceSlug={params.service}
                defaultCountry={normalizeCountry(params.country)}
                defaultEngagement={normalizeEngagement(params.engagement)}
              />
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942] uppercase">
                  What Happens Next
                </p>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#475569]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0F172A]">1. Instant NDA Receipt:</strong> Receive a
                      timestamped Mutual NDA reference ID immediately upon submission.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0F172A]">2. Query Sheet &amp; Audit:</strong> A
                      senior mechanical engineer checks datum schemes, tolerances, and missing views.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0F172A]">3. Itemised Scope &amp; Hours:</strong>{' '}
                      Clear USD / EUR / GBP / INR quote with native CAD delivery milestone dates.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#0B192C] p-6 text-white">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#93C5FD] uppercase">
                  Direct Engineering Desk
                </p>
                <p className="mt-2 text-sm font-semibold">{ARKA_BRAND.leadershipRole}</p>
                <p className="mt-1 text-xs text-[#CBD5E1]">{ARKA_BRAND.shiftHours}</p>
                <div className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs">
                  <p>
                    <a href={`mailto:${ARKA_BRAND.email}`} className="text-[#93C5FD] hover:underline">
                      {ARKA_BRAND.email}
                    </a>
                  </p>
                  <p>
                    <a href={`tel:${ARKA_BRAND.phoneE164}`} className="font-semibold text-white hover:text-[#93C5FD]">
                      {ARKA_BRAND.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
