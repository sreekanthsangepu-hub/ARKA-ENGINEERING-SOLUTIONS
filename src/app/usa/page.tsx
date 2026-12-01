import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle2, Clock, Globe2, ShieldCheck } from 'lucide-react';
import { REGIONAL_DESKS, WORK_CASE_STUDIES } from '@/lib/arka-data';
import { CadBlueprintGrid } from '@/components/visuals/CadBlueprintGrid';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'USA Mechanical Design & CAD Outsourcing | Arka Engineering Solutions',
  description:
    'ASME Y14.5-2018 mechanical CAD drafting, Ansys FEA, and DFM engineering billed in USD with EST/PST morning overlap and on-site US support.',
};

export default function UsaDeskPage() {
  const usaStudies = WORK_CASE_STUDIES.filter((s) => s.region.includes('USA'));

  return (
    <>
      <section className="bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span>{REGIONAL_DESKS.usa.region} · Billed in {REGIONAL_DESKS.usa.currency}</span>
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                ASME Y14.5 CAD &amp; Manufacturing Engineering for US Teams
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">
                Overnight CAD turnaround backed by live US morning standups (
                {REGIONAL_DESKS.usa.overlapWindow}) and on-site engineering support for plant
                walkdowns, 3D laser scanning, and first-article prototyping.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#11223A] p-4">
                  <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#93C5FD]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>US MORNING OVERLAP</span>
                  </p>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{REGIONAL_DESKS.usa.overlapWindow}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#11223A] p-4">
                  <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <span>US DRAWING STANDARDS</span>
                  </p>
                  <p className="mt-1 text-xs text-[#CBD5E1]">{REGIONAL_DESKS.usa.standards}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CadBlueprintGrid standardLabel="ASME Y14.5-2018 · INCH / METRIC" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Assigned USA On-Ground Partners
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0F172A]">
                Physical Plant &amp; Prototype Continuity Across North America
              </h2>
              <ul className="space-y-3 pt-2 text-sm text-[#0F172A]">
                {REGIONAL_DESKS.usa.partnerCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {usaStudies.map((study) => (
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
              Request a US-Standard NDA Quote (USD)
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Upload SolidWorks, Inventor, Creo, NX, STEP, IGES, or AutoCAD DWG files securely.
            </p>
          </div>
          <NdaCadRfqForm defaultCountry="US" />
        </div>
      </section>
    </>
  );
}
