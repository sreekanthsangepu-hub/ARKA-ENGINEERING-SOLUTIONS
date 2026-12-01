'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { ArkaLogo } from '@/components/brand/ArkaLogo';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Software', href: '/software/solidworks' },
  { label: 'Work', href: '/work' },
  { label: 'USA', href: '/usa' },
  { label: 'Europe', href: '/europe' },
  { label: 'Contact', href: '/contact' },
] as const;

export function ArkaHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      {/* Main Unified Crisp White Sticky Nav */}
      <div>
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Arka Engineering Solutions — Home"
            className="inline-flex min-h-[44px] items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
          >
            <ArkaLogo variant="dark" />
          </Link>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F6F8FB] hover:text-[#0F2942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/rfq"
              className="hidden min-h-[44px] items-center justify-center rounded-lg bg-[#1D5BD6] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1648AD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] sm:inline-flex"
            >
              Request NDA Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#0B192C] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#E2E8F0] bg-white px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#0F172A] hover:bg-[#F6F8FB]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/rfq"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1D5BD6] px-5 text-sm font-semibold text-white hover:bg-[#1648AD]"
              >
                Request NDA Quote
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
