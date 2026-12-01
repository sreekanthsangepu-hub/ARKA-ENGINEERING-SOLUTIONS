import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { ARKA_BRAND } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'NDA & IP Custody Policy | Arka Engineering Solutions',
  description:
    'Mutual NDA protocol, strict IP ownership, isolated CAD file custody, and zero cross-client reuse commitments.',
};

export default function NdaIpPolicyPage() {
  return (
    <div className="bg-[#F6F8FB] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-12">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#1D5BD6] uppercase">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Confidentiality &amp; IP Custody</span>
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Mutual NDA &amp; Intellectual Property Policy
          </h1>
          <p className="mt-2 text-xs text-[#475569]">
            Applies to all RFQ uploads, CAD assemblies, drawings, and simulation files submitted to{' '}
            {ARKA_BRAND.name}.
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#0F172A]">
            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                1. Mutual NDA Before Scoping
              </h2>
              <p className="text-[#475569]">
                Every RFQ submitted through our platform requires explicit Mutual NDA confirmation
                and issues an instant timestamped NDA receipt ID. Countersigned PDF NDAs (or
                client-supplied corporate NDAs) are executed before detailed CAD work begins.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                2. 100% Client Intellectual Property Ownership
              </h2>
              <p className="text-[#475569]">
                All native CAD models, 2D prints, BOMs, custom iLogic/API macros, and Ansys models
                created under an active SOW belong exclusively to the client. {ARKA_BRAND.name}{' '}
                retains zero proprietary claims over client product geometry.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                3. Isolated Workspaces &amp; Zero Cross-Client Reuse
              </h2>
              <p className="text-[#475569]">
                Client CAD files are restricted strictly to the assigned engineering lead,
                second-engineer QA reviewer, and (only when explicitly authorized for physical
                survey or prototyping) the assigned USA or European fulfillment partner. Proprietary
                client geometry is never used in public portfolios without written approval.
              </p>
            </section>

            <div className="pt-2">
              <Link
                href="/rfq"
                className="inline-flex min-h-[44px] items-center rounded-full bg-[#1D5BD6] px-6 text-xs font-semibold text-white hover:bg-[#1648AD]"
              >
                Submit Protected NDA RFQ →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
