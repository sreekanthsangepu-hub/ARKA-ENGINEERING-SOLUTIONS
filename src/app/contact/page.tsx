import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Globe2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { ARKA_BRAND, REGIONAL_DESKS } from '@/lib/arka-data';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'Contact Engineering Desk | Arka Engineering Solutions',
  description:
    'Reach Arka Engineering Solutions directly for CAD outsourcing, FEA/CFD simulation, and Assigned USA & European Partner coordination.',
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
              Direct Engineering Desk · {ARKA_BRAND.responseSla}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Speak Directly With Our Engineering Leadership
            </h1>
            <p className="text-base leading-relaxed text-[#CBD5E1]">
              Connect with our {ARKA_BRAND.leadershipRole} for technical scoping, dedicated CAD
              seat planning, or coordination with our Assigned USA &amp; European On-Ground Partners.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F8FB] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942] uppercase">
                  Primary Contact
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
                  {ARKA_BRAND.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#475569]">
                  {ARKA_BRAND.leadershipRole}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4 text-xs text-[#0F172A]">
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <a
                      href={`tel:${ARKA_BRAND.phoneE164}`}
                      className="font-semibold hover:text-[#1D5BD6]"
                    >
                      {ARKA_BRAND.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <a
                      href={`mailto:${ARKA_BRAND.email}`}
                      className="font-semibold hover:text-[#0F2942]"
                    >
                      {ARKA_BRAND.email}
                    </a>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                    <span>{ARKA_BRAND.shiftHours}</span>
                  </p>
                  <div className="flex items-start gap-2.5 pt-1">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                    <address className="not-italic leading-relaxed text-[#475569]">
                      {ARKA_BRAND.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942] uppercase">
                  <Globe2 className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                  <span>Regional Partner Routing</span>
                </p>
                <div className="mt-4 space-y-4 text-xs">
                  <div className="border-b border-[#E2E8F0] pb-3">
                    <p className="font-semibold text-[#0F172A]">{REGIONAL_DESKS.usa.region}</p>
                    <p className="mt-0.5 text-[#475569]">{REGIONAL_DESKS.usa.overlapWindow}</p>
                    <Link
                      href="/usa"
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#0F2942] hover:underline"
                    >
                      <span>USA Desk &amp; Partners</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>

                  <div>
                    <p className="font-semibold text-[#0F172A]">{REGIONAL_DESKS.europe.region}</p>
                    <p className="mt-0.5 text-[#475569]">{REGIONAL_DESKS.europe.overlapWindow}</p>
                    <Link
                      href="/europe"
                      className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#0F2942] hover:underline"
                    >
                      <span>Europe Desk &amp; Partners</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#0B192C] p-5 text-xs text-[#CBD5E1]">
                <p className="flex items-center gap-2 font-semibold text-white">
                  <ShieldCheck className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  <span>Zero Unverified Assumptions</span>
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Mutual NDA receipt issued automatically upon CAD submission; IP transfers 100% upon
                  final delivery.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <NdaCadRfqForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
