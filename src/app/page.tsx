import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, Globe2, Layers, ShieldCheck } from 'lucide-react';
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
    title: 'Improve product design quality.',
    desc: 'Wall thickness, ribs, bosses, draft angles, and enclosure geometry engineered right from the start.',
  },
  {
    title: 'Reduce design iterations.',
    desc: 'Practical injection moulding DFM reviews and parting-line feasibility checks before committing to tooling.',
  },
  {
    title: 'Accelerate product development.',
    desc: 'Manufacturing-ready 3D CAD models, 2D drawings, Bills of Materials (BOM), and revision documentation.',
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Lag-Free Native MP4 Video Background (fwengineering.co.uk style) */}
      <section className="relative overflow-hidden border-b-4 border-[#BDFF00] bg-[#002833] text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/arka-hero-poster.jpg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        >
          <source src="/videos/arka-hero.mp4" type="video/mp4" />
        </video>

        {/* Smooth left-to-right gradient scrim for ultra-crisp text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00242E]/95 via-[#003442]/82 to-[#003442]/35"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl space-y-6">
            <p className="inline-block border border-[#BDFF00]/50 bg-[#00242E]/80 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.14em] text-[#BDFF00] uppercase">
              ARKA ENGINEERING SOLUTIONS · HYDERABAD, INDIA
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.1] font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px]">
              Plastic Product Design &amp; Development.
            </h1>

            <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[#00E5FF] sm:text-2xl">
              From Concept to Manufacturing
            </p>

            <p className="max-w-2xl text-base leading-[1.75] text-[#E2E8F0] sm:text-lg">
              Specialist plastic component design, injection moulding design for manufacturability
              (DFM), and manufacturing-ready CAD documentation in{' '}
              <strong className="font-semibold text-white">SolidWorks</strong> and{' '}
              <strong className="font-semibold text-white">Siemens NX</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/rfq"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#BDFF00] px-6 text-sm font-bold text-[#000000] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDFF00]"
              >
                <span>Request a DFM / CAD Review</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center gap-2 border-2 border-white bg-[#00242E]/70 px-6 text-sm font-semibold text-white transition-colors hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                <span>Explore Core Services</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]">
              <span>India · USA · United Kingdom · UAE</span>
              <span className="text-[#BDFF00]">|</span>
              <span>SolidWorks &amp; Siemens NX</span>
              <span className="text-[#BDFF00]">|</span>
              <span>Mutual NDA Protected</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US & PRACTICAL OUTCOMES (White 2-Column Split — fwengineering.co.uk layout) */}
      <section className="border-b-2 border-[#0F172A] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: About Us */}
            <div className="space-y-5 lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#003442] uppercase">
                About Us
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl leading-[1.18] font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                Practical plastic component engineering from concept to manufacturing.
              </h2>
              <p className="text-base leading-[1.8] text-[#334155]">
                <strong className="font-semibold text-[#0F172A]">ARKA ENGINEERING SOLUTIONS</strong>{' '}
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

            {/* Right Column: 3 Quantified / Practical Outcomes */}
            <div className="space-y-6 lg:col-span-6">
              {OUTCOMES.map((item) => (
                <div
                  key={item.title}
                  className="border-2 border-[#0F172A] bg-[#F8FAFC] p-6 transition-colors hover:border-[#003442]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[#003442] text-[#BDFF00]">
                      <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-[1.7] text-[#334155]">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES & SOFTWARE (Deep Petrol Teal #003442 Band with Lime & Cyan Accents) */}
      <section className="border-b-2 border-[#0F172A] bg-[#003442] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#BDFF00] uppercase">
                Our Core Services
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Focused Plastic Design, DFM &amp; CAD Documentation.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 border-2 border-white px-5 text-sm font-semibold text-white transition-colors hover:border-[#BDFF00] hover:text-[#BDFF00]"
            >
              <span>View All Service Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ARKA_SERVICES.map((service, idx) => {
              const isLime = idx === 0 || idx === 3;
              const accentBorder = isLime ? 'border-[#BDFF00]' : 'border-[#00E5FF]';
              const accentBg = isLime ? 'bg-[#BDFF00] text-[#000000]' : 'bg-[#00E5FF] text-[#000000]';
              const accentText = isLime ? 'text-[#BDFF00]' : 'text-[#00E5FF]';

              return (
                <div
                  key={service.slug}
                  className={`flex flex-col justify-between border-2 ${accentBorder} bg-[#002631] p-7`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-block px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase ${accentBg}`}
                      >
                        0{idx + 1} · Core Service
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]">
                        SolidWorks · Siemens NX
                      </span>
                    </div>

                    <h3
                      className={`mt-4 border-b-2 pb-3 font-[family-name:var(--font-display)] text-2xl font-semibold text-white ${accentBorder}`}
                    >
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.7] text-[#E2E8F0]">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-white">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`}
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
                      className={`flex min-h-[44px] w-full items-center justify-center gap-2 px-4 text-sm font-bold transition-colors ${accentBg} hover:bg-white`}
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Engineering Software Strip */}
          <div className="mt-14 border-t border-white/15 pt-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#00E5FF] uppercase">
                  Engineering Software
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                  Native CAD Delivery in SolidWorks &amp; Siemens NX
                </h3>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {CAD_PLATFORMS.map((sw) => (
                <Link
                  key={sw.slug}
                  href={`/software/${sw.slug}`}
                  className="group flex flex-col justify-between border-2 border-white/25 bg-[#002029] p-6 transition-colors hover:border-[#BDFF00]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-[family-name:var(--font-display)] text-xl font-semibold text-white group-hover:text-[#BDFF00]">
                        {sw.name}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#94A3B8]">
                        {sw.nativeFormats}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-[1.7] text-[#CBD5E1]">{sw.summary}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#00E5FF]">
                    <span>View {sw.name} Capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ARKA? & ENGAGEMENT MODELS (White Band — Sharp Structural Borders) */}
      <section className="border-b-2 border-[#0F172A] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#003442] uppercase">
              Why ARKA?
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
              Built Around Practical Plastic Engineering &amp; Tooling Feasibility.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="border-2 border-[#0F172A] bg-white p-6"
              >
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold text-[#003442]">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg font-semibold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#334155]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Engagement Models */}
          <div className="mt-16 border-t-2 border-[#0F172A] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#003442] uppercase">
                  Our Engagement Models
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
                  Flexible Support From Paid Pilots to Long-Term Partnerships.
                </h2>
              </div>
              <Link
                href="/rfq"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#000000] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#003442]"
              >
                <span>Discuss Your Scope</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="flex flex-col justify-between border-2 border-[#0F172A] bg-[#F8FAFC] p-5"
                >
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#003442] uppercase">
                      {model.sla}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#0F172A]">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#334155]">{model.desc}</p>
                  </div>
                  <p className="mt-4 border-t border-[#CBD5E1] pt-3 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#003442]">
                    {model.pricing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & TARGET MARKETS + COMMITMENT (Light Slate Band) */}
      <section className="bg-[#F1F5F9] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Industries We Aim to Support */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#003442] uppercase">
                  Industries We Aim to Support
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#0F172A]">
                  Designed for Product Manufacturers &amp; Injection Moulders.
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {INDUSTRY_SECTORS.map((sector) => (
                  <div
                    key={sector.name}
                    className="border-2 border-[#0F172A] bg-white p-5"
                  >
                    <div className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-bold text-[#003442] uppercase">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{sector.count}</span>
                    </div>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-[#0F172A]">
                      {sector.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-[1.6] text-[#334155]">{sector.focus}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Markets & Our Commitment */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold tracking-[0.16em] text-[#003442] uppercase">
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  <span>Our Target Markets</span>
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#0F172A]">
                  India · USA · United Kingdom · UAE
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {TARGET_MARKETS.map((market) => (
                  <Link
                    key={market.name}
                    href={market.href}
                    className="flex items-center justify-between border-2 border-[#0F172A] bg-white px-5 py-4 transition-colors hover:bg-[#003442] hover:text-white group"
                  >
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-base font-semibold">
                        {market.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[#475569] group-hover:text-[#CBD5E1]">
                        {market.detail}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#003442] group-hover:text-[#BDFF00]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="border-2 border-[#003442] bg-[#003442] p-6 text-white">
                <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#BDFF00] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Our Commitment</span>
                </p>
                <p className="mt-2 text-sm leading-[1.7] text-[#E2E8F0]">
                  We aim to become a trusted engineering partner by delivering practical,
                  manufacturable and cost-effective product design solutions.
                </p>
                <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-[#CBD5E1]">
                  {ARKA_BRAND.engagementNote}
                </p>
                <div className="mt-5">
                  <Link
                    href="/rfq"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#BDFF00] px-5 text-sm font-bold text-[#000000] transition-colors hover:bg-white"
                  >
                    <span>Start With a Paid Pilot or DFM Review</span>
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
