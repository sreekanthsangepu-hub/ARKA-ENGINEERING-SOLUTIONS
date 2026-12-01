import Link from 'next/link';
import { ArrowRight, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="font-[family-name:var(--font-mono)] text-xs font-semibold tracking-[0.18em] text-[#1D5BD6] uppercase">
        Error 404 · Page Not Found
      </p>
      <h1 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        This Engineering Page Could Not Be Found
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#475569]">
        The URL you requested may have moved or does not exist. Explore our CAD outsourcing
        capabilities or return to the Arka Engineering Solutions homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D5BD6] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1648AD]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#E2E8F0] px-5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#0F2942] hover:text-[#0F2942]"
        >
          <span>Explore Services</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
