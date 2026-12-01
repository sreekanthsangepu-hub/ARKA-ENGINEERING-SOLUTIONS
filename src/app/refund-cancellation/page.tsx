import type { Metadata } from 'next';
import { ARKA_BRAND } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'Cancellation & Milestone Policy | Arka Engineering Solutions',
  description:
    'B2B Statement of Work cancellation, milestone billing, and dedicated CAD engineer notice terms.',
};

export default function RefundCancellationPage() {
  return (
    <div className="bg-[#F6F8FB] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#1D5BD6] uppercase">
            Commercial Governance
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Cancellation, Milestone &amp; Refund Policy
          </h1>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#0F172A]">
            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                1. Fixed-Price &amp; Milestone Projects
              </h2>
              <p className="text-[#475569]">
                If a client cancels an active Statement of Work prior to completion, billing is
                settled strictly for verified engineering hours and completed milestones delivered up
                to the written cancellation notice date. Any unearned advance milestone balance is
                refunded within 10 business days.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                2. Hourly-Cap &amp; Dedicated Engineer Retainers
              </h2>
              <p className="text-[#475569]">
                Dedicated CAD Draughtsman and engineering seat retainers may be paused or
                concluded with 15 days&rsquo; written notice prior to the next monthly billing
                cycle, with full handover of all in-progress native CAD files.
              </p>
            </section>

            <section className="space-y-2 border-t border-[#E2E8F0] pt-6">
              <p className="text-[#475569]">
                Billing or milestone inquiries:{' '}
                <a href={`mailto:${ARKA_BRAND.email}`} className="font-semibold text-[#0F2942] underline">
                  {ARKA_BRAND.email}
                </a>{' '}
                · {ARKA_BRAND.phoneDisplay}
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
