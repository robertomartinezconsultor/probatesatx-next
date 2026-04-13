import Link from 'next/link';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'En Espa\u00f1ol', href: '/es' },
];

const serviceLinks = [
  { label: 'Muniment of Title', href: '/probate/muniment-of-title' },
  { label: 'Independent Administration', href: '/probate/independent-administration' },
  { label: 'Small Estate Affidavit', href: '/probate/small-estate-affidavit' },
  { label: 'Affidavit of Heirship', href: '/probate/affidavit-of-heirship' },
  { label: 'Simple Will', href: '/estate-planning/simple-will' },
  { label: 'Estate Plan Bundle', href: '/estate-planning/estate-plan-bundle' },
  { label: 'Living Trust', href: '/estate-planning/living-trust' },
  { label: 'Powers of Attorney', href: '/estate-planning/powers-of-attorney' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a2540] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Logo + Description + Social */}
          <div>
            <Link href="/" className="inline-block">
              <span
                className="text-2xl font-bold text-white tracking-tight"
                style={{ fontFamily: 'Cormorant Garamond, serif' }}
              >
                ProbatesATX
              </span>
            </Link>
            <p className="mt-4 text-sm text-white/60 leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Trusted probate and estate planning attorneys serving San Antonio and all of Bexar County, Texas. We guide families through the legal process with compassion and clarity.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {/* Facebook */}
              <a href="https://facebook.com/probatesatx" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-white/50 hover:text-[#c9a84c] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              {/* Google */}
              <a href="https://g.page/probatesatx" target="_blank" rel="noopener noreferrer" aria-label="Google" className="text-white/50 hover:text-[#c9a84c] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="https://linkedin.com/company/probatesatx" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-white/50 hover:text-[#c9a84c] transition-colors">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#c9a84c] font-bold mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-[#c9a84c] transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#c9a84c] font-bold mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-[#c9a84c] transition-colors" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-[#c9a84c] font-bold mb-5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Contact
            </h3>
            <ul className="space-y-4" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[#c9a84c]">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>San Antonio, TX 78205<br />Bexar County, Texas</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#c9a84c]">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <a href="tel:+12105550123" className="text-white/60 hover:text-[#c9a84c] transition-colors">(210) 555-0123</a>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#c9a84c]">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4l-10 7L2 4" />
                </svg>
                <a href="mailto:info@probatesatx.com" className="text-white/60 hover:text-[#c9a84c] transition-colors">info@probatesatx.com</a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[#c9a84c]">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span>Mon - Fri: 9:00 AM - 5:00 PM<br />Sat: By Appointment</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          <p className="text-xs text-white/40 text-center md:text-left">
            &copy; 2026 ProbatesATX. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/40">
            <Link href="/privacy" className="hover:text-[#c9a84c] transition-colors">Privacy Policy</Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-[#c9a84c] transition-colors">Terms</Link>
            <span className="text-white/20">|</span>
            <Link href="/disclaimer" className="hover:text-[#c9a84c] transition-colors">Disclaimer</Link>
            <span className="text-white/20">|</span>
            <a href="https://eltigrelabs.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#c9a84c] transition-colors">
              Powered by ELTIGRELABS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
