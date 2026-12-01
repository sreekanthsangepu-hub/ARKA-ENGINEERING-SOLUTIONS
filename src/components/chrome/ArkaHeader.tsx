'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Globe2, Menu, X } from 'lucide-react';
import { ArkaLogo } from '@/components/brand/ArkaLogo';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Software', href: '/software/solidworks' },
  { label: 'Work', href: '/work' },
] as const;

const GLOBAL_REGIONS = [
  {
    label: 'USA',
    href: '/usa',
    subtitle: 'ASME Y14.5 · Imperial & Dual-Unit · EST/PST',
  },
  {
    label: 'Europe',
    href: '/europe',
    subtitle: 'ISO GPS · DIN / BS 8888 · EU 2023/1230 · CET',
  },
] as const;

export function ArkaHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalOpen, setGlobalOpen] = useState(false);
  const [mobileGlobalOpen, setMobileGlobalOpen] = useState(false);
  const globalMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (globalMenuRef.current && !globalMenuRef.current.contains(event.target as Node)) {
        setGlobalOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setGlobalOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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

            {/* Global Dropdown (USA & Europe) */}
            <div
              ref={globalMenuRef}
              className="relative"
              onMouseEnter={() => setGlobalOpen(true)}
              onMouseLeave={() => setGlobalOpen(false)}
            >
              <button
                type="button"
                aria-expanded={globalOpen}
                aria-haspopup="menu"
                onClick={() => setGlobalOpen((prev) => !prev)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F6F8FB] hover:text-[#0F2942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                <Globe2 className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                <span>Global</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#475569] transition-transform duration-150 ${
                    globalOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {globalOpen && (
                <div
                  role="menu"
                  aria-label="Global Engineering Desks"
                  className="absolute top-full left-0 z-50 w-72 pt-1.5"
                >
                  <div className="rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-lg">
                    {GLOBAL_REGIONS.map((region) => (
                      <Link
                        key={region.href}
                        href={region.href}
                        role="menuitem"
                        onClick={() => setGlobalOpen(false)}
                        className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#F6F8FB]"
                      >
                        <p className="text-sm font-semibold text-[#0F172A]">{region.label}</p>
                        <p className="mt-0.5 text-xs text-[#475569]">{region.subtitle}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F6F8FB] hover:text-[#0F2942] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            >
              Contact
            </Link>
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

              <div>
                <button
                  type="button"
                  aria-expanded={mobileGlobalOpen}
                  onClick={() => setMobileGlobalOpen((prev) => !prev)}
                  className="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg px-3 text-sm font-medium text-[#0F172A] hover:bg-[#F6F8FB]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-[#1D5BD6]" aria-hidden="true" />
                    <span>Global</span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#475569] transition-transform duration-150 ${
                      mobileGlobalOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {mobileGlobalOpen && (
                  <div className="ml-4 flex flex-col gap-1 border-l border-[#E2E8F0] pl-3">
                    {GLOBAL_REGIONS.map((region) => (
                      <Link
                        key={region.href}
                        href={region.href}
                        onClick={() => {
                          setMobileGlobalOpen(false);
                          setMobileOpen(false);
                        }}
                        className="flex min-h-[40px] items-center rounded-lg px-3 text-sm font-medium text-[#334155] hover:bg-[#F6F8FB]"
                      >
                        {region.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#0F172A] hover:bg-[#F6F8FB]"
              >
                Contact
              </Link>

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
