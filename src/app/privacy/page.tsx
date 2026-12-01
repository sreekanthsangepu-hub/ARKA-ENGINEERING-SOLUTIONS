import type { Metadata } from 'next';
import { ARKA_BRAND } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'Privacy Policy (GDPR & Global) | Arka Engineering Solutions',
  description:
    'How Arka Engineering Solutions collects, secures, and processes B2B contact inquiries and technical RFQ uploads under GDPR and global privacy standards.',
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F6F8FB] py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-8 shadow-sm sm:p-12">
          <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#1D5BD6] uppercase">
            Data Protection &amp; EU GDPR
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-[#475569]">
            Last Updated: December 1, 2026 · Data Controller: {ARKA_BRAND.name}
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[#0F172A]">
            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                1. Information We Collect
              </h2>
              <p className="text-[#475569]">
                When you submit an RFQ or contact inquiry, we collect your name, company name, work
                email, business phone number, region, CAD platform preferences, and any technical
                files you voluntarily attach (<code>.STEP</code>, <code>.IGES</code>,{' '}
                <code>.SLDPRT</code>, <code>.DWG</code>, <code>.DXF</code>, <code>.PDF</code>).
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                2. Lawful Basis &amp; How We Use Data
              </h2>
              <p className="text-[#475569]">
                We process contact and RFQ information solely to prepare technical estimates,
                execute Mutual NDAs, assign appropriate engineering teams or regional USA/Europe
                partners, and fulfill contracted services. Marketing updates are sent only when you
                explicitly opt in.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                3. European Union &amp; UK GDPR Rights
              </h2>
              <p className="text-[#475569]">
                Clients located in the EU, EEA, or United Kingdom have the right to request access,
                rectification, portability, or permanent erasure of personal data and uploaded RFQ
                artifacts at any time. We do not sell or rent contact lists to third-party brokers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F2942]">
                4. Retention &amp; Security Controls
              </h2>
              <p className="text-[#475569]">
                Technical RFQ files for non-awarded bids are purged upon client request or after
                standard quote validity windows. Forms are protected with TLS encryption,
                rate-limiting, and Cloudflare Turnstile bot mitigation.
              </p>
            </section>

            <section className="space-y-2 border-t border-[#E2E8F0] pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                Privacy &amp; GDPR Requests
              </h2>
              <p className="text-[#475569]">
                To exercise access, correction, or deletion rights, email{' '}
                <a href={`mailto:${ARKA_BRAND.email}`} className="font-semibold text-[#0F2942] underline">
                  {ARKA_BRAND.email}
                </a>{' '}
                or call{' '}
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
