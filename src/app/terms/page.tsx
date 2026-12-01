import type { Metadata } from 'next';
import Link from 'next/link';
import { ARKA_BRAND } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Arka Engineering Solutions',
  description:
    'B2B engineering services terms and conditions governing CAD drafting, FEA/CFD simulation, SOWs, deliverables, and payment milestones.',
};

export default function TermsPage() {
  return (
    <div className="bg-[#F6F8FB] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#1D5BD6] uppercase">
            Legal &amp; Commercial Terms
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Terms &amp; Conditions of Service
          </h1>
          <p className="mt-2 text-xs text-[#475569]">
            Effective Date: December 1, 2026 · Entity: {ARKA_BRAND.name}
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#0F172A]">
            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                1. Scope of Engineering Services
              </h2>
              <p className="text-[#475569]">
                {ARKA_BRAND.name} provides B2B mechanical engineering, CAD drafting, 3D modeling,
                FEA/CFD simulation, sheet metal and structural steel detailing, and product
                development support (&ldquo;Services&rdquo;). Every engagement is governed by a
                written Statement of Work (SOW), approved Purchase Order, or Dedicated Engineer
                Retainer Agreement executed prior to project kickoff.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                2. Client Inputs &amp; Technical Assumptions
              </h2>
              <p className="text-[#475569]">
                Clients are responsible for providing accurate baseline geometry, operating load
                conditions, material specifications, and company drawing standards. Prior to
                modeling, our engineers issue a Query Sheet to resolve ambiguities before billable
                production hours accrue.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                3. Quality Review &amp; Revisions
              </h2>
              <p className="text-[#475569]">
                All deliverables undergo an internal second-engineer QA check for interference,
                GD&amp;T completeness, and BOM consistency. Minor corrections aligning with the
                original SOW are included within the agreed delivery window; new design changes
                requested after sign-off are scoped via a change order.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                4. Intellectual Property &amp; Confidentiality
              </h2>
              <p className="text-[#475569]">
                Upon milestone settlement, 100% of custom CAD assemblies, drawings, DXFs, and
                simulation archives created specifically for the client become the exclusive
                intellectual property of the client. See our{' '}
                <Link href="/nda-ip-policy" className="font-semibold text-[#0F2942] underline">
                  NDA &amp; IP Custody Policy
                </Link>{' '}
                for full details.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                5. Invoicing, Currency &amp; Taxes
              </h2>
              <p className="text-[#475569]">
                Invoices are issued in USD ($), EUR (€), GBP (£), or INR (₹) per the executed SOW.
                International clients in the USA and Europe may contract directly or through our
                assigned regional partner entities where specified in writing.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                6. Limitation of Liability
              </h2>
              <p className="text-[#475569]">
                Engineering models and simulation reports are advisory and based on client-supplied
                inputs. Final physical prototype testing, regulatory certification (CE, UL, FDA,
                ASME), and shop-floor validation remain the responsibility of the manufacturing
                entity unless explicitly contracted under a separate Partner Inspection Agreement.
              </p>
            </section>

            <section className="space-y-2 border-t border-[#E2E8F0] pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                Legal &amp; Commercial Contact
              </h2>
              <p className="text-[#475569]">
                Questions regarding these Terms may be directed to our {ARKA_BRAND.leadershipRole} at{' '}
                <a href={`mailto:${ARKA_BRAND.email}`} className="font-semibold text-[#0F2942] underline">
                  {ARKA_BRAND.email}
                </a>{' '}
                or{' '}
                <a href={`tel:${ARKA_BRAND.phoneE164}`} className="font-semibold text-[#0F2942] underline">
                  {ARKA_BRAND.phoneDisplay}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
