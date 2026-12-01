import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle2, Clock, Globe2, ShieldCheck } from 'lucide-react';
import { REGIONAL_DESKS, WORK_CASE_STUDIES } from '@/lib/arka-data';
import { CadBlueprintGrid } from '@/components/visuals/CadBlueprintGrid';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'Europe & UK Mechanical Design & CAD Engineering | Arka Engineering Solutions',
  description:
    'ISO GPS, DIN EN ISO, BS 8888 & EU Machinery Regulation 2023/1230 CAD outsourcing billed in EUR/GBP with CET/GMT overlap and GDPR data controls.',
};

export default function EuropeDeskPage() {
  const euStudies = WORK_CASE_STUDIES.filter(
    (s) => s.region.includes('EU') || s.region.includes('United Kingdom'),
  );

  return (
    <>
      <section className="bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>{REGIONAL_DESKS.europe.region} · Billed in {REGIONAL_DESKS.europe.currency}</span>
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                ISO GPS &amp; DIN EN ISO Engineering for European Manufacturers
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                Direct afternoon alignment with DACH, UK, Benelux, Nordic, and Italian engineering
                teams ({REGIONAL_DESKS.europe.overlapWindow}), GDPR-compliant data custody, and
                on-site European support for plant visits and 3D laser scanning.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#11223A] p-4">
                  <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#93C5FD]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>EUROPEAN TIMEZONE OVERLAP</span>
                  </p>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{REGIONAL_DESKS.europe.overlapWindow}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#11223A] p-4">
                  <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <span>EUROPEAN STANDARDS &amp; CE</span>
                  </p>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{REGIONAL_DESKS.europe.standards}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CadBlueprintGrid standardLabel="ISO GPS / DIN EN ISO / BS 8888" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Assigned European On-Ground Partners
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0F172A]">
                GDPR-Ready Engineering with Physical EU &amp; UK Support
              </h2>
              <ul className="space-y-3 pt-2 text-sm text-[#0F172A]">
                {REGIONAL_DESKS.europe.partnerCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {euStudies.slice(0, 4).map((study) => (
                <article
                  key={study.id}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F6F8FB]"
                >
                  <div className="relative aspect-[3/2] w-full bg-[#0B192C]">
                    <Image
                      src={study.imageSrc}
                      alt={study.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 28vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0F2942]">
                      {study.region} · {study.standard}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#475569]">{study.outcomeMetric}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0F172A]">
              Request an EU / UK NDA Quote (EUR / GBP)
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Protected by Mutual NDA, explicit GDPR intake consent, and second-engineer ISO GPS verification.
            </p>
          </div>
          <NdaCadRfqForm defaultCountry="EU" />
        </div>
      </section>
    </>
  );
}
