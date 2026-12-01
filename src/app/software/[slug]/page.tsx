import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, Cpu, Database } from 'lucide-react';
import { CAD_PLATFORMS, WORK_CASE_STUDIES } from '@/lib/arka-data';
import { CadBlueprintGrid } from '@/components/visuals/CadBlueprintGrid';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

interface SoftwarePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CAD_PLATFORMS.map((platform) => ({ slug: platform.slug }));
}

export async function generateMetadata({ params }: SoftwarePageProps): Promise<Metadata> {
  const { slug } = await params;
  const platform = CAD_PLATFORMS.find((p) => p.slug === slug);
  if (!platform) {
    return { title: 'CAD Platform Not Found | Arka Engineering Solutions' };
  }
  return {
    title: `${platform.name} CAD Outsourcing & Engineering | Arka Engineering Solutions`,
    description: platform.summary,
  };
}

export default async function SoftwareDetailPage({ params }: SoftwarePageProps) {
  const { slug } = await params;
  const platform = CAD_PLATFORMS.find((p) => p.slug === slug);
  if (!platform) {
    notFound();
  }

  const relatedStudies = WORK_CASE_STUDIES.filter((study) =>
    study.cadPlatform.toLowerCase().includes(platform.name.split(' ')[0]?.toLowerCase() ?? ''),
  );
  const displayStudies = relatedStudies.length > 0 ? relatedStudies : WORK_CASE_STUDIES.slice(0, 2);

  return (
    <>
      <section className="bg-[#0B192C] pt-14 pb-16 text-white sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>{platform.vendor} · Native CAD Delivery</span>
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {platform.headline}
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">{platform.summary}</p>
              <div className="flex flex-wrap gap-3 pt-2 font-[family-name:var(--font-mono)] text-xs">
                <span className="rounded-full border border-white/15 bg-[#11223A] px-4 py-1.5 text-[#93C5FD]">
                  {platform.nativeFormats}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#11223A] px-4 py-1.5 text-[#CBD5E1]">
                  <Database className="h-3.5 w-3.5 text-[#1D5BD6]" aria-hidden="true" />
                  <span>{platform.pdmReady}</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CadBlueprintGrid standardLabel={`${platform.name.toUpperCase()} · ${platform.pdmReady}`} />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {CAD_PLATFORMS.map((item) => (
              <Link
                key={item.slug}
                href={`/software/${item.slug}`}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-xs font-semibold transition-colors ${
                  item.slug === platform.slug
                    ? 'border-[#1D5BD6] bg-[#1D5BD6] text-white'
                    : 'border-white/15 bg-[#11223A] text-white hover:border-[#1D5BD6]'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#1D5BD6] uppercase">
                Platform Capabilities
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0F172A]">
                Delivered Ready to Rebuild in Your {platform.name} Seat
              </h2>
              <ul className="space-y-3 pt-2 text-sm text-[#0F172A]">
                {platform.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F2942]" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link
                  href="/rfq"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1D5BD6] px-6 text-xs font-semibold text-white hover:bg-[#1648AD]"
                >
                  <span>Start a {platform.name} Pilot</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {displayStudies.map((study) => (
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
                      {study.cadPlatform} · {study.region}
                    </p>
                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#475569]">{study.deliverables}</p>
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
              Request an NDA {platform.name} Engineering Quote
            </h2>
          </div>
          <NdaCadRfqForm />
        </div>
      </section>
    </>
  );
}
