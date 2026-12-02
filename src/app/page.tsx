import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import {
  ARKA_BRAND,
  ARKA_SERVICES,
  CAD_PLATFORMS,
  ENGAGEMENT_MODELS,
  INDUSTRY_SECTORS,
  TARGET_MARKETS,
  TRUST_PILLARS,
} from '@/lib/arka-data';

export const metadata: Metadata = {
  title:
    'Arka Engineering Solutions | Plastic Product Design & Injection Moulding DFM',
  description:
    'ARKA ENGINEERING SOLUTIONS LLP (Hyderabad, India) — Plastic component design, injection moulding DFM, product development, and engineering documentation in SolidWorks & Siemens NX.',
};

const OUTCOMES = [
  {
    title: 'Improve Product Design Quality',
    desc: 'Wall thickness, ribs, bosses, draft angles, and enclosure geometry engineered right from the start.',
  },
  {
    title: 'Reduce Design Iterations',
    desc: 'Practical injection moulding DFM reviews and parting-line feasibility checks before committing to tooling.',
  },
  {
    title: 'Accelerate Product Development',
    desc: 'Manufacturing-ready 3D CAD models, 2D drawings, Bills of Materials (BOM), and revision documentation.',
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Original Arka Navy & Steel-Blue CAD Video Background */}
      <section className="relative overflow-hidden border-b border-[#1E293B] bg-[#0A192F] text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/arka-hero-poster.jpg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-85"
        >
          <source src="/videos/arka-hero.mp4" type="video/mp4" />
        </video>

        {/* Smooth executive navy gradient scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A192F]/95 via-[#0A192F]/80 to-[#0A192F]/30"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-md border border-[#93C5FD]/30 bg-[#0F2744]/85 px-3.5 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.14em] text-[#93C5FD] uppercase">
              ARKA ENGINEERING SOLUTIONS · HYDERABAD, INDIA
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Plastic Product Design &amp; Development
            </h1>

            <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[#60A5FA] sm:text-2xl">
              From Concept to Manufacturing
            </p>

            <p className="max-w-2xl text-base leading-[1.75] text-[#CBD5E1] sm:text-lg">
              Focused on plastic component design, injection moulding design for manufacturability
              (DFM), and manufacturing-ready CAD documentation in{' '}
              <strong className="font-semibold text-white">SolidWorks</strong> and{' '}
              <strong className="font-semibold text-white">Siemens NX</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/rfq"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md bg-[#1D5BD6] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1648AD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93C5FD]"
              >
                <span>Request Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-md border border-white/25 bg-[#0F2744]/70 px-6 text-sm font-semibold text-white transition-colors hover:border-[#93C5FD] hover:text-[#93C5FD]"
              >
                <span>Explore Core Services</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
              <span>India · USA · United Kingdom · UAE</span>
              <span className="text-[#3B82F6]">|</span>
              <span>SolidWorks &amp; Siemens NX</span>
              <span className="text-[#3B82F6]">|</span>
              <span>Mutual NDA Protected</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US & PRACTICAL OUTCOMES */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                About Us
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl leading-[1.18] font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Practical plastic component engineering from concept to manufacturing.
              </h2>
              <p className="text-base leading-[1.8] text-[#334155]">
                <strong className="font-semibold text-[#0A192F]">ARKA ENGINEERING SOLUTIONS</strong>{' '}
                is an engineering design and product development company based in Hyderabad, India,
                focused on plastic component design and injection moulding design for
                manufacturability (DFM).
              </p>
              <p className="text-base leading-[1.8] text-[#334155]">
                We support product manufacturers, engineering companies and injection moulding
                businesses with reliable CAD design services, engineering modifications and
                manufacturing-ready documentation. Our objective is to help customers improve
                product design quality, reduce design iterations and accelerate product development
                through practical engineering solutions.
              </p>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {OUTCOMES.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-colors hover:border-[#1D5BD6]"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0A192F] font-[family-name:var(--font-mono)] text-xs font-bold text-white">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#475569]">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES & SOFTWARE (Executive Cool Slate Band) */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Our Core Services
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                Focused Plastic Design, DFM &amp; CAD Documentation
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-5 text-sm font-semibold text-[#0A192F] transition-colors hover:border-[#1D5BD6] hover:text-[#1D5BD6]"
            >
              <span>View All Service Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ARKA_SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-7 shadow-xs transition-colors hover:border-[#1D5BD6]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                    <span className="inline-block rounded-md bg-[#0A192F] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#93C5FD] uppercase">
                      0{idx + 1} · Core Service
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-xs text-[#64748B]">
                      SolidWorks · Siemens NX
                    </span>
                  </div>

                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0A192F]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#475569]">{service.shortDesc}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#0F172A]">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D5BD6]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0A192F] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1D5BD6]"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Software Strip */}
          <div className="mt-14 rounded-md border border-[#1E293B] bg-[#0A192F] p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                  Engineering Software
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                  Native CAD Delivery in SolidWorks &amp; Siemens NX
                </h3>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {CAD_PLATFORMS.map((sw) => (
                <Link
                  key={sw.slug}
                  href={`/software/${sw.slug}`}
                  className="group flex flex-col justify-between rounded-md border border-white/15 bg-[#0F2744] p-6 transition-colors hover:border-[#60A5FA]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-display)] text-xl font-bold text-white group-hover:text-[#93C5FD]">
                        {sw.name}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                        {sw.nativeFormats}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#CBD5E1]">{sw.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#60A5FA]">
                    <span>View {sw.name} Capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ARKA? & ENGAGEMENT MODELS */}
      <section className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
              Why ARKA?
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Built Around Practical Plastic Engineering &amp; Tooling Feasibility
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#1D5BD6]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-[#0A192F]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#475569]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Engagement Models */}
          <div className="mt-16 border-t border-[#E2E8F0] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                  Our Engagement Models
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                  Flexible Support From Paid Pilots to Long-Term Partnerships
                </h2>
              </div>
              <Link
                href="/rfq"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1D5BD6] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1648AD]"
              >
                <span>Request Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="flex flex-col justify-between rounded-md border border-[#E2E8F0] bg-white p-5"
                >
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1D5BD6] uppercase">
                      {model.sla}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#475569]">{model.desc}</p>
                  </div>
                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 font-[family-name:var(--font-mono)] text-[11px] font-medium text-[#0A192F]">
                    {model.pricing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & TARGET MARKETS + COMMITMENT */}
      <section className="bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Industries We Aim to Support */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                  Industries We Aim to Support
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0A192F]">
                  Designed for Product Manufacturers &amp; Injection Moulders
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {INDUSTRY_SECTORS.map((sector) => (
                  <div
                    key={sector.name}
                    className="rounded-md border border-[#E2E8F0] bg-white p-5"
                  >
                    <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#1D5BD6] uppercase">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{sector.count}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-bold text-[#0A192F]">
                      {sector.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.6] text-[#475569]">{sector.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Markets & Our Commitment */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span>Our Target Markets</span>
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0A192F]">
                  India · USA · United Kingdom · UAE
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {TARGET_MARKETS.map((market) => (
                  <Link
                    key={market.name}
                    href={market.href}
                    className="group flex items-center justify-between rounded-md border border-[#E2E8F0] bg-white px-5 py-4 transition-colors hover:border-[#1D5BD6] hover:bg-[#0A192F] hover:text-white"
                  >
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-base font-bold">
                        {market.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569] group-hover:text-[#CBD5E1]">
                        {market.detail}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#1D5BD6] group-hover:text-[#93C5FD]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="rounded-md border border-[#1E293B] bg-[#0A192F] p-6 text-white">
                <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#93C5FD] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Our Commitment</span>
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-[#E2E8F0]">
                  We aim to become a trusted engineering partner by delivering practical,
                  manufacturable and cost-effective product design solutions.
                </p>
                <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-[#94A3B8]">
                  {ARKA_BRAND.engagementNote}
                </p>
                <div className="mt-5">
                  <Link
                    href="/rfq"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#1D5BD6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1648AD]"
                  >
                    <span>Request Quotation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
