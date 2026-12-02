import Link from 'next/link';
import { ArrowRight, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl">
        Page Not Found (404)
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#475569]">
        The URL you requested may have moved or does not exist. Explore our plastic product design
        and injection moulding DFM services or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 bg-[#000000] px-5 text-sm font-semibold text-white transition-[transform,background-color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#003442] active:scale-[0.98]"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[44px] items-center gap-2 border-2 border-[#0F172A] px-5 text-sm font-semibold text-[#0F172A] transition-[transform,background-color,color] duration-150 [transition-timing-function:var(--ease-out)] hover:bg-[#003442] hover:text-white active:scale-[0.98]"
        >
          <span>Explore Services</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
