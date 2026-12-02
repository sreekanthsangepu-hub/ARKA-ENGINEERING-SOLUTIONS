import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import { ARKA_SERVICES, DRAWING_STANDARDS, type ServiceGroup } from '@/lib/arka-data';

export const metadata: Metadata = {
  title: 'Plastic Product Design, Injection Moulding DFM & CAD Services | Arka Engineering Solutions',
  description:
    'Explore Arka Engineering Solutions core services: Plastic Component Design, Injection Moulding DFM, Product Design & Development, and Engineering Documentation in SolidWorks & Siemens NX.',
};

const SERVICE_GROUPS: readonly ServiceGroup[] = [
  'Plastic Component Design',
  'Injection Moulding DFM',
  'Product Design & Development',
  'Engineering Documentation',
];

export default function ServicesIndexPage() {
  return (
    <>
      <section className="border-b-4 border-[#BDFF00] bg-[#003442] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#BDFF00] uppercase">
              Core Capabilities · SolidWorks &amp; Siemens NX
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Plastic Product Design, DFM &amp; Engineering Documentation
            </h1>
            <p className="text-base leading-relaxed text-[#E2E8F0]">
              Practical plastic component engineering and injection moulding DFM support from
              concept to manufacturing. Project-specific capabilities and deliverables are
              confirmed before engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {SERVICE_GROUPS.map((group) => {
            const items = ARKA_SERVICES.filter((s) => s.group === group);
            return (
              <div key={group} className="space-y-6">
                <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3">
                  <Wrench className="h-5 w-5 text-[#1D5BD6]" aria-hidden="true" />
                  <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
                    {group}
                  </h2>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <div
                      key={service.slug}
                      className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F6F8FB] p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                          <span>{service.turnaround}</span>
                          <span className="font-semibold text-[#0F2942]">{service.startingAnchor}</span>
                        </div>
                        <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {service.summary}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs text-[#0F172A]">
                          {service.deliverables.slice(0, 3).map((del) => (
                            <li key={del} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F2942]" aria-hidden="true" />
                              <span>{del}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:underline"
                        >
                          <span>View Specifications</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/rfq?service=${service.slug}`}
                          className="inline-flex min-h-[44px] items-center rounded-full bg-[#1D5BD6] px-4 text-xs font-semibold text-white hover:bg-[#1648AD]"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-[#F6F8FB] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
            Supported Drawing &amp; Compliance Standards
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DRAWING_STANDARDS.map((std) => (
              <div key={std.code} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942]">
                  {std.code}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">{std.region}</p>
                <p className="mt-1 text-xs text-[#475569]">{std.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
