import Link from 'next/link';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { ArkaLogo } from '@/components/brand/ArkaLogo';
import { ARKA_BRAND } from '@/lib/arka-data';

export function ArkaFooter() {
  return (
    <footer className="border-t border-[#1E293B] bg-[#0A192F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & Contact */}
          <div className="space-y-4 lg:col-span-4">
            <ArkaLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              Plastic product design &amp; development company based in Hyderabad, India—focused on
              plastic component design, injection moulding DFM, and manufacturing-ready CAD
              documentation.
            </p>
            <div className="space-y-2 pt-1 text-xs">
              <p className="font-semibold text-[#93C5FD]">{ARKA_BRAND.legalName}</p>
              <p>
                <a
                  href={`mailto:${ARKA_BRAND.email}`}
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-white underline-offset-4 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  {ARKA_BRAND.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${ARKA_BRAND.phoneE164}`}
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-white hover:text-[#93C5FD]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  {ARKA_BRAND.phoneDisplay}
                </a>
              </p>
              <address className="pt-1 not-italic leading-relaxed text-[#94A3B8]">
                The District Building, 12th Floor, The District
                <br />
                Myscape Road, Financial District
                <br />
                Nanakramguda, Hyderabad, Telangana – 500032, India.
              </address>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/rfq"
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1D5BD6] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#1648AD]"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Core Services
              </h3>
              <ul className="space-y-2 text-xs text-[#CBD5E1]">
                <li>
                  <Link href="/services/plastic-component-design" className="hover:text-white">
                    Plastic Component Design
                  </Link>
                </li>
                <li>
                  <Link href="/services/injection-moulding-dfm" className="hover:text-white">
                    Injection Moulding DFM
                  </Link>
                </li>
                <li>
                  <Link href="/services/product-design-development" className="hover:text-white">
                    Product Design &amp; Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/engineering-documentation" className="hover:text-white">
                    Engineering Documentation
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Software &amp; Markets
              </h3>
              <ul className="space-y-2 text-xs text-[#CBD5E1]">
                <li>
                  <Link href="/software/solidworks" className="hover:text-white">
                    SolidWorks
                  </Link>
                </li>
                <li>
                  <Link href="/software/siemens-nx" className="hover:text-white">
                    Siemens NX
                  </Link>
                </li>
                <li>
                  <Link href="/usa" className="hover:text-white">
                    USA &amp; India
                  </Link>
                </li>
                <li>
                  <Link href="/europe" className="hover:text-white">
                    United Kingdom &amp; UAE
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-white">
                    Demonstration Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Standards
              </h3>
              <ul className="space-y-2 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]">
                <li>ISO 20457</li>
                <li>ASME Y14.5</li>
                <li>ISO GPS (ISO 1101)</li>
                <li>BS 8888</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-[#93C5FD]">
                Legal &amp; Policies
              </h3>
              <ul className="space-y-2 text-xs text-[#CBD5E1]">
                <li>
                  <Link href="/nda-ip-policy" className="hover:text-white">
                    NDA &amp; IP Protection
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/refund-cancellation" className="hover:text-white">
                    Refund &amp; Cancellation
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} {ARKA_BRAND.legalName}. All rights reserved.</p>
            <p className="text-[11px] text-[#64748B]">{ARKA_BRAND.engagementNote}</p>
          </div>
          <p className="inline-flex shrink-0 items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#93C5FD]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hyderabad, Telangana, India · Mutual NDA Protected</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
