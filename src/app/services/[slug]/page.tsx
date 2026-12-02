import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, FileCode2, ShieldCheck } from 'lucide-react';
import { ARKA_SERVICES, JOB_PROCESS_STEPS } from '@/lib/arka-data';
import { CadBlueprintGrid } from '@/components/visuals/CadBlueprintGrid';
import { NdaCadRfqForm } from '@/components/forms/NdaCadRfqForm';

interface ServiceDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ARKA_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServiceDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const service = ARKA_SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: 'Service Not Found | Arka Engineering Solutions' };
  }
  return {
    title: `${service.title} | Arka Engineering Solutions`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { slug } = await params;
  const service = ARKA_SERVICES.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="bg-[#003442] pt-12 pb-16 text-white sm:pt-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold text-[#BDFF00] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-4 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.16em] text-[#BDFF00] uppercase">
                {service.group} · {service.turnaround}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-base leading-relaxed text-[#CBD5E1]">{service.summary}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {service.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-full border border-white/15 bg-[#002631] px-3.5 py-1 font-[family-name:var(--font-mono)] text-[11px] text-[#CBD5E1]"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[3/2] overflow-hidden  border border-white/15 bg-[#002631]">
                <Image
                  src={service.imageSrc}
                  alt={`${service.title} engineering deliverable preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className=" border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#003442] uppercase">
                <FileCode2 className="h-4 w-4 text-[#003442]" aria-hidden="true" />
                <span>Accepted Client Inputs</span>
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
                What You Can Send Us
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#0F172A]">
                {service.inputs.map((inp) => (
                  <li key={inp} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#003442]" aria-hidden="true" />
                    <span>{inp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className=" border border-[#CBD5E1] bg-[#F8FAFC] p-7">
              <p className="flex items-center gap-2 font-[family-name:var(--font-mono)] text-xs font-bold text-[#003442] uppercase">
                <ShieldCheck className="h-4 w-4 text-[#003442]" aria-hidden="true" />
                <span>QA-Verified Outputs · {service.startingAnchor}</span>
              </p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
                What Ships Back to Your Team
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#0F172A]">
                {service.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#003442]" aria-hidden="true" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10">
            <CadBlueprintGrid standardLabel={service.standards.join(' · ')} />
          </div>

          {/* How Every Job Runs (4-Step Process) */}
          <div className="mt-14 border-t border-[#CBD5E1] pt-12">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
              How Every Job Runs
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {JOB_PROCESS_STEPS.map((item) => (
                <div key={item.step} className="border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                  <span className="inline-block bg-[#003442] px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-xs font-bold text-[#BDFF00]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical FAQs */}
          <div className="mt-14 border-t border-[#CBD5E1] pt-12">
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#0F172A]">
              Technical Questions
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="border border-[#CBD5E1] bg-white p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#003442]">
                    {faq.q}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#CBD5E1] bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#0F172A]">
              Request an NDA Quote for {service.title}
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              Upload `.STEP`, `.IGES`, `.SLDPRT`, `.DWG`, `.DXF`, or marked-up `.PDF` files securely.
            </p>
          </div>
          <NdaCadRfqForm defaultServiceSlug={service.slug} />
        </div>
      </section>
    </>
  );
}
