import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ARKA_BRAND, INDUSTRY_SECTORS, WORK_CASE_STUDIES } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'Demonstration Projects & Capabilities | Arka Engineering Solutions',
  description:
    'Clearly identified demonstration projects illustrating plastic component design, injection moulding DFM, assembly modelling, and 2D engineering documentation.',
};

export default function WorkPortfolioPage() {
  return (
    <>
      <section className="border-b-4 border-[#BDFF00] bg-[#003442] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#BDFF00] uppercase">
              Clearly Identified Demonstration Projects
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Plastic Product Design &amp; DFM Demonstration Samples
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0]">
              {ARKA_BRAND.engagementNote}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {WORK_CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F6F8FB]"
              >
                <div className="relative aspect-[3/2] w-full bg-[#0B192C]">
                  <Image
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                      <span>{study.sector}</span>
                      <span className="font-semibold text-[#0F2942]">{study.region}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
                      {study.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569]">{study.summary}</p>
                    <div className="space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs text-[#0F172A]">
                      <p>
                        <strong className="font-semibold">Inputs:</strong> {study.inputFormat}
                      </p>
                      <p>
                        <strong className="font-semibold">Deliverables:</strong> {study.deliverables}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                      <span>{study.outcomeMetric}</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F6F8FB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
                Sector Depth Across 8 Industrial Verticals
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                Client identities remain protected under Mutual NDA unless explicit permission is granted.
              </p>
            </div>
            <Link
              href="/rfq"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D5BD6] px-6 text-sm font-semibold text-white hover:bg-[#1648AD]"
            >
              <span>Submit Your Scope Under NDA</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_SECTORS.map((sector) => (
              <div key={sector.name} className="rounded-xl border border-[#E2E8F0] bg-white p-5">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1D5BD6]">
                  {sector.count}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                  {sector.name}
                </h3>
                <p className="mt-1.5 text-xs text-[#475569]">{sector.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
