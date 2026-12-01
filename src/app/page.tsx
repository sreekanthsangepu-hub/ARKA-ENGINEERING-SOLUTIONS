import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  Layers,
  Lock,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  ARKA_BRAND,
  ARKA_SERVICES,
  CAD_PLATFORMS,
  DRAWING_STANDARDS,
  ENGAGEMENT_MODELS,
  ENGINEERING_INSIGHTS,
  INDUSTRY_SECTORS,
  REGIONAL_DESKS,
  TRUST_PILLARS,
  WORK_CASE_STUDIES,
  type ServiceGroup,
} from '@/lib/arka-data';
import { CadBlueprintGrid } from '@/components/visuals/CadBlueprintGrid';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

export const metadata: Metadata = {
  title: 'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing',
  description:
    'Mechanical design & CAD outsourcing, native 3D CAD modelling, plastic & sheet metal engineering, GD&T manufacturing drawings, and Ansys FEA/CFD simulation under Mutual NDA.',
};

const SERVICE_GROUPS: readonly ServiceGroup[] = [
  'Design & Drafting',
  'Simulation & Conversion',
  'Manufacturing Support',
  'Automation & Teams',
];

const HERO_GRID_STYLE = {
  backgroundImage:
    'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
  backgroundSize: '48px 48px',
};

export default function HomePage() {
  return (
    <>
      {/* 1. ORIGINAL EXECUTIVE HERO (#0B192C Graphite Titanium) */}
      <section
        className="relative overflow-hidden bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20 sm:pb-24"
        style={HERO_GRID_STYLE}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(760px 440px at 88% 12%, rgba(29, 91, 214, 0.22), transparent 65%), radial-gradient(520px 360px at 10% 90%, rgba(15, 41, 66, 0.35), transparent 60%)',
          }}
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E2E8F0]/20 bg-[#11223A] px-4 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-wider text-[#93C5FD] uppercase">
                <span>B2B CAD Outsourcing · Native 3D CAD · Plastic &amp; Sheet Metal · FEA/CFD</span>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Mechanical Design &amp; CAD Outsourcing, Without the Overhead
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                Outsource 3D parametric assemblies, plastic &amp; sheet metal designs, GD&amp;T
                production drawings, and Ansys simulation—delivered natively inside your{' '}
                <strong className="text-white">
                  SolidWorks, Inventor, Creo, NX, or AutoCAD
                </strong>{' '}
                templates under Mutual NDA.
              </p>

              <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                  <span>Dedicated CAD outsourcing pods for plastic, sheet metal &amp; mechanical assemblies</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                  <span>ASME Y14.5, ISO GPS, DIN EN ISO, BS 8888 &amp; EU 2023/1230 compliance</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]" aria-hidden="true" />
                  <span>Two-engineer peer review prior to delivery · Mutual NDA protection</span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="#rfq"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1D5BD6] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#1648AD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Request NDA Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#capabilities"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-[#11223A] px-6 text-sm font-semibold text-white transition-colors hover:border-[#1D5BD6]"
                >
                  <span>View Capabilities</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#11223A] shadow-2xl">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/hero-gearbox-cad.jpg"
                    alt="3D CAD cutaway of an industrial spiral helical bevel gearbox assembly showing splined shafts, bearings, and cast housing"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-white/10 bg-[#0B192C] p-4 font-[family-name:var(--font-mono)] text-[11px]">
                  <div>
                    <p className="text-[#9CA3AF]">VERIFICATION PROTOCOL</p>
                    <p className="mt-0.5 font-semibold text-white">ASME Y14.5 / ISO GPS</p>
                  </div>
                  <div>
                    <p className="text-[#9CA3AF]">QUOTE TURNAROUND</p>
                    <p className="mt-0.5 font-semibold text-[#93C5FD]">{ARKA_BRAND.responseSla}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Native CAD Strip */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] tracking-[0.16em] text-[#9CA3AF] uppercase">
              Native Engineering Platforms
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
              {CAD_PLATFORMS.map((cad) => (
                <Link
                  key={cad.slug}
                  href={`/software/${cad.slug}`}
                  className="flex min-h-[56px] flex-col justify-center rounded-xl border border-white/10 bg-[#11223A] px-3.5 py-2.5 transition-colors hover:border-[#1D5BD6]"
                >
                  <span className="font-[family-name:var(--font-display)] text-xs font-semibold text-white">
                    {cad.name}
                  </span>
                  <span className="mt-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[#93C5FD]">
                    {cad.nativeFormats.split('·')[0]?.trim()}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENGAGEMENT MODELS FRONT & CENTER (#FFFFFF) */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Flexible Engineering Engagement
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Three Ways to Deploy Arka Engineering Capacity
              </h2>
            </div>
            <Link
              href="/rfq"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2E8F0] px-5 text-xs font-semibold text-[#0F172A] hover:border-[#0F2942] hover:text-[#0F2942]"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((model, idx) => (
              <div
                key={model.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${
                  idx === 1
                    ? 'border-[#0F2942] bg-[#F6F8FB] ring-1 ring-[#0F2942]'
                    : 'border-[#E2E8F0] bg-[#F6F8FB]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0F2942]">
                    <span>{model.hours}</span>
                    <span className="text-[#1D5BD6]">{model.sla}</span>
                  </div>
                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-xl font-bold text-[#0F172A]">
                    {model.title}
                  </h3>
                  <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-bold text-[#0F2942]">
                    {model.pricing}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{model.desc}</p>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                  <Link
                    href={`/rfq?engagement=${model.id}`}
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 text-xs font-semibold transition-colors ${
                      idx === 1
                        ? 'bg-[#1D5BD6] text-white hover:bg-[#1648AD]'
                        : 'border border-[#0F2942] bg-white text-[#0F2942] hover:bg-[#0F2942] hover:text-white'
                    }`}
                  >
                    <span>Start {model.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. GLOBAL ENGINEERING DELIVERY (#F6F8FB) */}
      <section className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#0F2942] uppercase">
              Global Engineering Collaboration
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              Seamless Time-Zone Alignment &amp; Regional Standards
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Daily engineering reviews across North American morning (EST/PST) and European
              business hours (CET/GMT)—with local engineering liaison available for plant walkdowns,
              3D laser scanning, and prototype trials.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942] uppercase">
                    <Globe2 className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <span>{REGIONAL_DESKS.usa.region}</span>
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F6F8FB] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0F2942]">
                    {REGIONAL_DESKS.usa.currency}
                  </span>
                </div>
                <p className="mt-3 font-[family-name:var(--font-mono)] text-xs text-[#475569]">
                  Standards: {REGIONAL_DESKS.usa.standards}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <Clock className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                  <span>{REGIONAL_DESKS.usa.overlapWindow}</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                  {REGIONAL_DESKS.usa.partnerCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  href="/usa"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F2942] px-5 text-xs font-semibold text-white hover:bg-[#0B192C]"
                >
                  <span>Explore USA Desk &amp; Partners</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-7">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F2942] uppercase">
                    <Globe2 className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <span>{REGIONAL_DESKS.europe.region}</span>
                  </span>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F6F8FB] px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0F2942]">
                    {REGIONAL_DESKS.europe.currency}
                  </span>
                </div>
                <p className="mt-3 font-[family-name:var(--font-mono)] text-xs text-[#475569]">
                  Standards: {REGIONAL_DESKS.europe.standards}
                </p>
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#0F172A]">
                  <Clock className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                  <span>{REGIONAL_DESKS.europe.overlapWindow}</span>
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#0F172A]">
                  {REGIONAL_DESKS.europe.partnerCapabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <Link
                  href="/europe"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F2942] px-5 text-xs font-semibold text-white hover:bg-[#0B192C]"
                >
                  <span>Explore Europe Desk &amp; Partners</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-PILLAR ENGINEERING CAPABILITIES (#FFFFFF) */}
      <section id="capabilities" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Four Engineering Pillars
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Twelve Specialized CAD, Plastic &amp; Sheet Metal, and FEA Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E2E8F0] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F2942] hover:text-[#0F2942]"
            >
              <span>Full Capabilities Matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 space-y-12">
            {SERVICE_GROUPS.map((group) => {
              const items = ARKA_SERVICES.filter((s) => s.group === group);
              return (
                <div key={group} className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3">
                    <Wrench className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                      {group}
                    </h3>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {items.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F6F8FB] p-6 transition-colors hover:border-[#0F2942] hover:bg-white"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                            <span>{service.turnaround}</span>
                            <span className="font-semibold text-[#0F2942]">{service.startingAnchor}</span>
                          </div>
                          <h4 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A] group-hover:text-[#0F2942]">
                            {service.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                            {service.shortDesc}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-semibold text-[#1D5BD6]">
                          <span>{service.standards[0]}</span>
                          <span className="inline-flex items-center gap-1 text-[#0F2942]">
                            Specs &amp; Deliverables
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ENGINEERING PROOF, CASE STUDIES (#F6F8FB) & DARK QA BAND (#0B192C) */}
      <section className="border-t border-[#E2E8F0] bg-[#F6F8FB] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Engineering Proof
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Representative Case Studies &amp; Sector Coverage
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F2942] px-5 text-sm font-semibold text-white hover:bg-[#0B192C]"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WORK_CASE_STUDIES.slice(0, 6).map((study) => (
              <article
                key={study.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white"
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
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                      <span>{study.region}</span>
                      <span className="font-semibold text-[#0F2942]">{study.cadPlatform}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#0F172A]">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">{study.summary}</p>
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs">
                    <p className="text-[#0F172A]">
                      <strong className="font-semibold">Outcome:</strong> {study.outcomeMetric}
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#475569]">
                      Standard: {study.standard}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 8 Industry Sectors & 5 Drawing Standards */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRY_SECTORS.map((sector) => (
              <div
                key={sector.name}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5"
              >
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1D5BD6]">
                  {sector.count}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                  {sector.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{sector.focus}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:grid-cols-2 lg:grid-cols-5">
            {DRAWING_STANDARDS.map((std) => (
              <div key={std.code} className="border-l-2 border-[#1D5BD6] pl-3">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#0F172A]">
                  {std.code}
                </p>
                <p className="text-[11px] font-semibold text-[#0F2942]">{std.region}</p>
                <p className="mt-0.5 text-[11px] text-[#475569]">{std.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK PRECISION QA & STANDARDS BAND (#0B192C) */}
      <section className="bg-[#0B192C] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                Two-Engineer QA Discipline
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built Around How Senior Manufacturing Engineers Inspect Drawings
              </h2>
              <p className="text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                Offshore engineering fails when assumptions go undocumented or prints skip
                independent tolerance checks. Arka pairs an upfront query sheet with a mandatory
                second-engineer audit before release.
              </p>
            </div>
            <div className="lg:col-span-6">
              <CadBlueprintGrid />
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TRUST_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/10 bg-[#11223A] p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#93C5FD]">
                  0{idx + 1} / ARKA QA STANDARD
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-6 border-t border-white/10 pt-10 md:grid-cols-3">
            {ENGINEERING_INSIGHTS.map((insight) => (
              <article
                key={insight.title}
                className="rounded-2xl border border-white/10 bg-[#11223A] p-6"
              >
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#93C5FD] uppercase">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{insight.tag}</span>
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {insight.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">{insight.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INLINE NDA CAD RFQ WORKSPACE (#FFFFFF) */}
      <section id="rfq" className="border-t border-[#E2E8F0] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F6F8FB] px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#0F2942]">
                <Lock className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                <span>NDA-PROTECTED INTAKE</span>
              </div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Upload CAD Files or Request an Itemised Quote
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                Attach native `.SLDPRT`, `.STEP`, `.IGES`, `.DWG`, `.DXF`, or `.PDF` drawings under
                Mutual NDA protection. Our engineering desk responds within{' '}
                <strong className="text-[#0F172A]">15 minutes</strong> during overlap hours.
              </p>

              <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F6F8FB] p-5 text-xs text-[#475569]">
                <p className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  <ShieldCheck className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                  <span>Direct Engineering Desk</span>
                </p>
                <p>{ARKA_BRAND.leadershipRole}</p>
                <p>
                  <a href={`mailto:${ARKA_BRAND.email}`} className="font-semibold text-[#0F2942] hover:underline">
                    {ARKA_BRAND.email}
                  </a>
                </p>
                <p>
                  <a href={`tel:${ARKA_BRAND.phoneE164}`} className="font-semibold text-[#0F172A] hover:text-[#1D5BD6]">
                    {ARKA_BRAND.phoneDisplay}
                  </a>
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
