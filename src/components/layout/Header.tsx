'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const probateLinks = [
  { label: 'Muniment of Title', href: '/probate/muniment-of-title', price: '$2,500' },
  { label: 'Independent Administration', href: '/probate/independent-administration', price: '$3,500' },
  { label: 'Small Estate Affidavit', href: '/probate/small-estate-affidavit', price: '$1,500' },
  { label: 'Affidavit of Heirship', href: '/probate/affidavit-of-heirship', price: '' },
  { label: 'Determination of Heirship', href: '/probate/determination-of-heirship', price: '' },
  { label: 'Executor Guidance', href: '/probate/executor-guidance', price: '' },
];

const estateLinks = [
  { label: 'Simple Will', href: '/estate-planning/simple-will', price: '$750' },
  { label: 'Estate Plan Bundle', href: '/estate-planning/estate-plan-bundle', price: '$1,200' },
  { label: 'Living Trust', href: '/estate-planning/living-trust', price: '' },
  { label: 'Powers of Attorney', href: '/estate-planning/powers-of-attorney', price: '' },
  { label: 'Deed Transfers', href: '/estate-planning/deed-transfers', price: '' },
  { label: 'Estate Plan Review', href: '/estate-planning/estate-plan-review', price: '$500' },
];

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services', hasMega: true },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  const handleMegaEnter = () => {
    if (megaTimeout.current) clearTimeout(megaTimeout.current);
    setMegaOpen(true);
  };
  const handleMegaLeave = () => {
    megaTimeout.current = setTimeout(() => setMegaOpen(false), 200);
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isHome = pathname === '/';

  return (
    <>
      {/* ═══ HEADER ═══ */}
      <header
        className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
          scrolled || !isHome
            ? 'bg-[#0a2540] shadow-lg'
            : 'bg-[#0a2540]/90 backdrop-blur-md'
        }`}
        style={{ zIndex: 9990, position: 'fixed' }}
      >
        {/* Top accent line */}
        <div className="h-[2px] bg-gradient-to-r from-[#a08335] via-[#c9a84c] to-[#dbc06a]" />

        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
              {/* Gold icon mark */}
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#a08335] flex items-center justify-center shadow-md">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-[15px] font-semibold tracking-tight leading-tight"
                  style={{ fontFamily: 'var(--font-display)' }}>
                  ProbatesATX
                </span>
                <span className="text-[#c9a84c] text-[10px] font-medium tracking-[0.12em] uppercase leading-tight">
                  San Antonio Attorney
                </span>
              </div>
            </Link>

            {/* ── Desktop Nav ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.hasMega ? (
                  <div
                    key={link.label}
                    ref={megaRef}
                    className="relative"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <Link
                      href={link.href}
                      className={`relative px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 flex items-center gap-1 ${
                        isActive(link.href) || isActive('/probate') || isActive('/estate-planning')
                          ? 'text-white bg-white/10'
                          : 'text-white/70 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                        className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}>
                        <path d="M2.5 4l2.5 2.5L7.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </Link>

                    {/* ── Mega Dropdown ── */}
                    <div
                      className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[560px] bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden transition-all duration-200 ${
                        megaOpen
                          ? 'opacity-100 visible translate-y-0'
                          : 'opacity-0 invisible -translate-y-2'
                      }`}
                    >
                      <div className="grid grid-cols-2 divide-x divide-gray-100">
                        {/* Probate */}
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-md bg-[#0a2540] flex items-center justify-center">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
                                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                              </svg>
                            </div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0a2540]">Probate</span>
                          </div>
                          <ul className="space-y-0.5">
                            {probateLinks.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href}
                                  className="flex items-center justify-between py-2 px-2.5 -mx-2.5 rounded-lg text-[13px] text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors group">
                                  <span className="group-hover:text-[#0a2540] transition-colors">{item.label}</span>
                                  {item.price && (
                                    <span className="text-[11px] font-semibold text-[#c9a84c]">{item.price}</span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        {/* Estate Planning */}
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 rounded-md bg-[#0a2540] flex items-center justify-center">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                              </svg>
                            </div>
                            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0a2540]">Estate Planning</span>
                          </div>
                          <ul className="space-y-0.5">
                            {estateLinks.map((item) => (
                              <li key={item.href}>
                                <Link href={item.href}
                                  className="flex items-center justify-between py-2 px-2.5 -mx-2.5 rounded-lg text-[13px] text-[#1d1d1f] hover:bg-[#f5f5f7] transition-colors group">
                                  <span className="group-hover:text-[#0a2540] transition-colors">{item.label}</span>
                                  {item.price && (
                                    <span className="text-[11px] font-semibold text-[#c9a84c]">{item.price}</span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {/* Bottom bar */}
                      <div className="bg-[#fafafa] border-t border-gray-100 px-5 py-3 flex items-center justify-between">
                        <span className="text-[12px] text-[#6e6e73]">All services include flat-fee pricing</span>
                        <Link href="/services" className="text-[12px] font-semibold text-[#0a2540] hover:text-[#c9a84c] transition-colors">
                          All 14 Services →
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                      isActive(link.href)
                        ? 'text-white bg-white/10'
                        : 'text-white/70 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* ── Desktop Right ── */}
            <div className="hidden lg:flex items-center gap-4">
              <a href="tel:+12105550123" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <span className="text-[13px] font-medium">(210) 555-0123</span>
              </a>
              <Link href="/contact"
                className="bg-[#c9a84c] hover:bg-[#dbc06a] text-[#0a2540] text-[13px] font-semibold rounded-full px-5 py-2.5 transition-all duration-200 active:scale-[0.97] shadow-md shadow-[#c9a84c]/20">
                Free Consult
              </Link>
            </div>

            {/* ── Mobile Right ── */}
            <div className="flex lg:hidden items-center gap-3">
              {!mobileOpen && (
                <a href="tel:+12105550123"
                  className="w-11 h-11 rounded-full bg-[#c9a84c] flex items-center justify-center shadow-md"
                  style={{ WebkitTapHighlightColor: 'transparent' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0a2540" strokeWidth="2.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </a>
              )}
              <button
                type="button"
                onClick={() => { setMobileOpen(prev => !prev); }}
                onTouchEnd={(e) => { e.preventDefault(); setMobileOpen(prev => !prev); }}
                className="w-11 h-11 rounded-full bg-white/10 flex flex-col items-center justify-center gap-[5px] cursor-pointer select-none"
                aria-label="Toggle menu"
                aria-expanded={mobileOpen}
                style={{ WebkitTapHighlightColor: 'transparent', touchAction: 'manipulation' }}
              >
                <span className={`block h-[2px] w-[18px] bg-white transition-all duration-200 origin-center ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block h-[2px] w-[18px] bg-white transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-[2px] w-[18px] bg-white transition-all duration-200 origin-center ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ═══ MOBILE FULL-SCREEN MENU ═══ */}
      {mobileOpen && (
      <div
        className="fixed inset-0 lg:hidden"
        style={{ zIndex: 9989, WebkitTapHighlightColor: 'transparent' }}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-[#0a2540]" />

        {/* Content */}
        <div className="relative h-full flex flex-col pt-24 pb-12 px-8 animate-[fadeIn_200ms_ease-out]"
          style={{ paddingBottom: 'calc(48px + env(safe-area-inset-bottom, 0px))' }}
        >
          {/* Nav Links */}
          <nav className="flex-1 flex flex-col justify-center gap-2">
            {navLinks.map((link, i) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-3xl font-semibold tracking-tight transition-all duration-200 py-2 ${
                  isActive(link.href) ? 'text-[#c9a84c]' : 'text-white/80 active:text-white'
                }`}
                style={{
                  fontFamily: 'var(--font-display)',
                  transitionDelay: mobileOpen ? `${i * 50}ms` : '0ms',
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Bottom CTAs */}
          <div className="flex flex-col gap-3 mt-8">
            <a href="tel:+12105550123"
              className="flex items-center justify-center gap-2 text-white/50 text-sm py-3">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              (210) 555-0123
            </a>
            <Link href="/contact" onClick={() => setMobileOpen(false)}
              className="bg-[#c9a84c] text-[#0a2540] text-center text-base font-semibold rounded-2xl py-4 active:scale-[0.97] transition-all shadow-lg shadow-[#c9a84c]/20">
              Free Consultation
            </Link>
          </div>

          {/* Credentials — Bloomberg style */}
          <p className="text-[11px] text-white/25 text-center mt-6 tracking-wide">
            Texas State Bar &middot; 15+ Years &middot; Bilingual &middot; Bexar County
          </p>
        </div>
      </div>
      )}

      {/* Spacer for fixed header */}
      <div className="h-[66px]" />
    </>
  );
}
