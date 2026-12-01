import Link from 'next/link';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { ArkaLogo } from '@/components/brand/ArkaLogo';

export function ArkaFooter() {
  return (
    <footer className="bg-[#0B192C] text-[#CBD5E1]">
      {/* 2px Precision Copper Top Rule */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#1D5BD6]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <ArkaLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              B2B mechanical engineering, native 3D CAD modeling, GD&amp;T production drawings, and
              FEA simulation backed by assigned on-ground partners across the USA and Europe.
            </p>
            <div className="space-y-2 pt-1 text-xs">
              <p className="font-semibold text-white">Business Head &amp; Managing Director</p>
              <p>
                <a
                  href="mailto:info@arkaengineeringsolutions.com"
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-white underline-offset-4 hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                  info@arkaengineeringsolutions.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+919030752525"
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-white hover:text-[#CBD5E1]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                  +91 9030752525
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
          </div>

          {/* 5 Footer Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
                Services
              </h3>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                <li>
                  <Link href="/services/cad-drafting-3d-modelling" className="hover:text-white">
                    CAD Drafting &amp; 3D Modelling
                  </Link>
                </li>
                <li>
                  <Link href="/services/2d-drawings-gdnt" className="hover:text-white">
                    2D Drawings From 3D Models
                  </Link>
                </li>
                <li>
                  <Link href="/services/machine-spm-design" className="hover:text-white">
                    Machine &amp; Equipment Design
                  </Link>
                </li>
                <li>
                  <Link href="/services/fea-cfd-simulation" className="hover:text-white">
                    FEA &amp; CFD Simulation
                  </Link>
                </li>
                <li>
                  <Link href="/services/sheet-metal-fabrication-dxf" className="hover:text-white">
                    Plastic &amp; Sheet Metal Design
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="font-medium text-white hover:underline">
                    All Capabilities →
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
                CAD Platforms
              </h3>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                <li>
                  <Link href="/software/solidworks" className="hover:text-white">
                    SolidWorks
                  </Link>
                </li>
                <li>
                  <Link href="/software/inventor" className="hover:text-white">
                    Autodesk Inventor
                  </Link>
                </li>
                <li>
                  <Link href="/software/creo" className="hover:text-white">
                    PTC Creo
                  </Link>
                </li>
                <li>
                  <Link href="/software/solid-edge" className="hover:text-white">
                    Solid Edge
                  </Link>
                </li>
                <li>
                  <Link href="/software/siemens-nx" className="hover:text-white">
                    Siemens NX
                  </Link>
                </li>
                <li>
                  <Link href="/software/autocad" className="hover:text-white">
                    AutoCAD
                  </Link>
                </li>
                <li>
                  <Link href="/software/ansys" className="hover:text-white">
                    ANSYS FEA/CFD
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
                USA &amp; Europe
              </h3>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                <li>
                  <Link href="/usa" className="hover:text-white">
                    USA Engineering Desk
                  </Link>
                </li>
                <li>
                  <Link href="/europe" className="hover:text-white">
                    Europe Partner Network
                  </Link>
                </li>
                <li>
                  <Link href="/work" className="hover:text-white">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    India Design Center
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
                Standards
              </h3>
              <ul className="space-y-2 font-[family-name:var(--font-mono)] text-[11px] text-[#94A3B8]">
                <li>ASME Y14.5-2018</li>
                <li>ISO GPS (ISO 1101)</li>
                <li>DIN EN ISO</li>
                <li>BS 8888</li>
                <li>EU 2023/1230</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-wider text-white">
                Legal &amp; Policies
              </h3>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                <li>
                  <Link href="/nda-ip-policy" className="font-medium text-white hover:underline">
                    NDA &amp; IP Custody Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy (GDPR)
                  </Link>
                </li>
                <li>
                  <Link href="/refund-cancellation" className="hover:text-white">
                    Cancellation &amp; Milestones
                  </Link>
                </li>
                <li>
                  <Link href="/rfq" className="hover:text-white">
                    NDA-Gated CAD Intake
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Arka Engineering Solutions. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
            Native CAD · Two-Engineer QA · Mutual NDA First
          </p>
        </div>
      </div>
    </footer>
  );
}
