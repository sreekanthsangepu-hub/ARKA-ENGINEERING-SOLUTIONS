import type { Metadata } from 'next';
import { CheckCircle2, Lock, ShieldCheck } from 'lucide-react';
import { ARKA_BRAND } from '@/lib/arka-data';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'Request Quotation & NDA CAD Intake | Arka Engineering Solutions',
  description:
    'Submit .STEP, .IGES, .SLDPRT, .SLDASM, .PRT, .DWG, or .PDF drawings under Mutual NDA protection to request an itemized engineering quotation.',
};

export default function RfqPage() {
  return (
    <>
      <section className="border-b border-[#1E293B] bg-[#0A192F] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Mutual NDA Gated Intake · {ARKA_BRAND.responseSla}</span>
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Request Engineering Quotation
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                Every upload requires explicit Mutual NDA acceptance, issues an instant timestamped
                NDA Receipt ID, and routes directly to our Hyderabad engineering desk.
              </p>
            </div>

            <div className="rounded-md border border-white/15 bg-[#0F2744] p-4 text-xs text-[#CBD5E1]">
              <p className="flex items-center gap-2 font-semibold text-white">
                <ShieldCheck className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Accepted Formats (&le; 50 MB each)</span>
              </p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[11px] text-[#93C5FD]">
                .STEP · .STP · .IGES · .IGS · .SLDPRT · .SLDASM · .PRT · .DWG · .PDF
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <NdaCadRfqForm />
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="rounded-md border border-[#E2E8F0] bg-white p-6">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#1D5BD6] uppercase">
                  What Happens Next
                </p>
                <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#475569]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0A192F]">1. Instant NDA Receipt:</strong> Receive a
                      timestamped Mutual NDA reference ID immediately upon submission.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0A192F]">2. Scope &amp; DFM Check:</strong> We review
                      your CAD inputs, plastic component requirements, and deliverable standards.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <span>
                      <strong className="text-[#0A192F]">3. Itemized Quotation:</strong> Receive a
                      clear scope, timeline, and quotation confirmed before engagement.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-md border border-[#1E293B] bg-[#0A192F] p-6 text-white">
                <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#93C5FD] uppercase">
                  Direct Engineering Desk
                </p>
                <p className="mt-2 text-sm font-semibold">{ARKA_BRAND.legalName}</p>
                <p className="mt-1 text-xs text-[#CBD5E1]">{ARKA_BRAND.shiftHours}</p>
                <div className="mt-4 space-y-2 border-t border-white/15 pt-4 text-xs">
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
