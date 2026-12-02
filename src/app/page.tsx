import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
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
    'Arka Engineering Solutions | Mechanical Design & CAD Outsourcing (Hyderabad, India)',
  description:
    'Mechanical engineering & CAD outsourcing from Hyderabad, India: plastic component design, injection moulding DFM, product development, and 2D/BOM documentation in SolidWorks & Siemens NX.',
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
      {/* 1. HERO SECTION — 19s Live-Action Hardware & Manufacturing MP4 */}
      <section className="relative overflow-hidden border-b-4 border-[#BDFF00] bg-[#002833] text-white">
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#00242E]/95 via-[#003442]/82 to-[#003442]/35"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-24">
          <div className="max-w-3xl space-y-5">
            <p className="inline-block border border-[#BDFF00]/60 bg-[#00242E]/85 px-3 py-1 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-wider text-[#BDFF00] uppercase">
              Mechanical engineering &amp; CAD outsourcing · Hyderabad, India
            </p>

            <h1 className="font-[family-name:var(--font-display)] text-4xl leading-[1.08] font-semibold tracking-[-0.025em] text-white sm:text-5xl lg:text-[52px]">
              Mechanical design &amp; CAD outsourcing, without the overhead
            </h1>

            <p className="max-w-2xl text-base leading-[1.75] text-[#E2E8F0] sm:text-lg">
              From Hyderabad, India, <strong className="font-semibold text-white">ARKA ENGINEERING SOLUTIONS</strong>{' '}
              designs, models, and details plastic components, injection moulding DFM packages,
              product assemblies, and manufacturing documentation for OEMs across India, USA, UK
              &amp; UAE—natively inside <strong className="font-semibold text-white">SolidWorks</strong> and{' '}
              <strong className="font-semibold text-white">Siemens NX</strong>.
            </p>

            <ul className="space-y-2 text-sm text-[#E2E8F0]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BDFF00]" aria-hidden="true" />
                <span>
                  <strong className="text-white">Native delivery</strong> in SolidWorks and Siemens NX, saved to your version &amp; template
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" aria-hidden="true" />
                <span>
                  <strong className="text-white">Your standard:</strong> ISO 20457, ASME Y14.5, ISO GPS, BS 8888, or your own border
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#BDFF00]" aria-hidden="true" />
                <span>
                  <strong className="text-white">No surprises:</strong> Mutual NDA before files, query &amp; DFM check upfront, itemized quotation
                </span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/rfq"
                className="inline-flex min-h-[48px] items-center gap-2 bg-[#BDFF00] px-6 text-sm font-bold text-[#000000] transition-[transform,background-color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-white active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BDFF00]"
              >
                <span>Request Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center gap-2 border-2 border-white bg-[#00242E]/70 px-6 text-sm font-semibold text-white transition-[transform,border-color,color] duration-150 [transition-timing-function:var(--ease-out)] hover:border-[#00E5FF] hover:text-[#00E5FF] active:scale-[0.98]"
              >
                <span>Explore Core Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT US & PRACTICAL OUTCOMES (Editorial Split — No Redundant Card Boxes) */}
      <section className="border-b-2 border-[#0F172A] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-[family-name:var(--font-display)] text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                Practical plastic component engineering from concept to manufacturing.
              </h2>
              <p className="max-w-[65ch] text-base leading-[1.8] text-[#334155]">
                <strong className="font-semibold text-[#0F172A]">ARKA ENGINEERING SOLUTIONS</strong>{' '}
                is an engineering design and product development company based in Hyderabad, India,
                focused on plastic component design and injection moulding design for
                manufacturability (DFM).
              </p>
              <p className="max-w-[65ch] text-base leading-[1.8] text-[#334155]">
                We support product manufacturers, engineering companies and injection moulding
                businesses with reliable CAD design services, engineering modifications and
                manufacturing-ready documentation—helping you improve design quality, reduce
                iterations and accelerate product development.
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#0F172A] lg:col-span-6">
              {OUTCOMES.map((item) => (
                <div key={item.title} className="flex items-start gap-4 py-6">
                  <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-[#003442] text-[#BDFF00]">
                    <Check className="h-4 w-4 stroke-[3]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-[1.7] text-[#334155]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE SERVICES & SOFTWARE (Deep Petrol Teal #003442 Band) */}
      <section className="border-b-2 border-[#0F172A] bg-[#003442] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                Everything a manufacturer sends to a drawing office, from one engineering team.
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[#CBD5E1]">
                Four focused plastic product design, DFM, and documentation services. Click Learn
                more on any card to review the inputs we need, deliverables, standards applied, and
                process.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] items-center gap-2 border-2 border-white px-5 text-sm font-semibold text-white transition-[transform,border-color,color] duration-150 [transition-timing-function:var(--ease-out)] hover:border-[#BDFF00] hover:text-[#BDFF00] active:scale-[0.98]"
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
                      <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#CBD5E1]">
                        SolidWorks · NX
                      </span>
                    </div>

                    <div className={`mt-3 h-0.5 w-full ${isLime ? 'bg-[#BDFF00]' : 'bg-[#00E5FF]'}`} />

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
                      className={`flex min-h-[44px] w-full items-center justify-center gap-2 px-4 text-sm font-bold transition-[transform,background-color] duration-150 [transition-timing-function:var(--ease-out)] active:scale-[0.98] ${accentBg} hover:bg-white`}
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Engineering Software Strip */}
          <div className="mt-14 border-t border-white/15 pt-10">
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
              Native CAD Delivery in SolidWorks &amp; Siemens NX
            </h3>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {CAD_PLATFORMS.map((sw) => (
                <Link
                  key={sw.slug}
                  href={`/software/${sw.slug}`}
                  className="group flex flex-col justify-between border-2 border-white/25 bg-[#002029] p-6 transition-[transform,border-color] duration-150 [transition-timing-function:var(--ease-out)] hover:border-[#BDFF00] active:scale-[0.99]"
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
                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#00E5FF]">
                    <span>View {sw.name} Capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY ARKA? & ENGAGEMENT MODELS (Varied Editorial Layout) */}
      <section className="border-b-2 border-[#0F172A] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
              Outsourcing fails on unclear inputs, unchecked outputs and surprise scopes. We removed all three.
            </h2>
            <p className="mt-3 text-base leading-[1.75] text-[#475569]">
              Our workflow is built around what product manufacturers and injection moulders need
              most: clear upfront questions, practical DFM before tooling, and native CAD files that
              open cleanly.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-[#003442] pt-4">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#0F172A]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.7] text-[#334155]">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Engagement Models */}
          <div className="mt-16 border-t-2 border-[#0F172A] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-2xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
                Flexible Engagement Models.
              </h2>
              <Link
                href="/rfq"
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#000000] px-6 text-sm font-semibold text-white transition-[transform,background-color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#003442] active:scale-[0.98]"
              >
                <span>Request Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.id}
                  className="flex flex-col justify-between border border-[#CBD5E1] bg-[#F8FAFC] p-5"
                >
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0F172A]">
                      {model.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.65] text-[#334155]">{model.desc}</p>
                  </div>
                  <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs font-semibold text-[#003442]">
                    {model.pricing}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & TARGET MARKETS + COMMITMENT */}
      <section className="bg-[#F1F5F9] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                Industries We Support.
              </h2>

              <div className="divide-y divide-[#CBD5E1] border-t border-b border-[#0F172A] bg-white">
                {INDUSTRY_SECTORS.map((sector) => (
                  <div
                    key={sector.name}
                    className="flex flex-col justify-between gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6"
                  >
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#0F172A]">
                      {sector.name}
                    </h3>
                    <p className="text-xs leading-[1.6] text-[#475569] sm:text-right">
                      {sector.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <Globe2 className="h-5 w-5 text-[#003442]" aria-hidden="true" />
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-[-0.02em] text-[#0F172A]">
                  India · USA · UK · UAE
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {TARGET_MARKETS.map((market) => (
                  <Link
                    key={market.name}
                    href={market.href}
                    className="group flex items-center justify-between border border-[#0F172A] bg-white px-5 py-3.5 transition-[transform,background-color,color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#003442] hover:text-white active:scale-[0.99]"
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
                      className="h-4 w-4 shrink-0 text-[#003442] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#BDFF00]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>

              <div className="border-2 border-[#003442] bg-[#003442] p-6 text-white">
                <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#BDFF00] uppercase">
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
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#BDFF00] px-5 text-sm font-bold text-[#000000] transition-[transform,background-color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-white active:scale-[0.98]"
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
