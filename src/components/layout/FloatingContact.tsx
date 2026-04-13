'use client';

import { useState, useEffect } from 'react';

export default function FloatingContact() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem('floatingContactDismissed') === '1') {
      setDismissed(true);
      return;
    }

    const onScroll = () => {
      setVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    sessionStorage.setItem('floatingContactDismissed', '1');
  };

  const show = visible && !dismissed;

  return (
    <div
      className={`fixed bottom-6 right-6 z-[900] flex flex-col items-end gap-2.5 transition-all duration-300 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      {/* Dismiss */}
      <button
        onClick={handleDismiss}
        className="self-end mb-0.5 w-6 h-6 flex items-center justify-center rounded-full bg-white/10 backdrop-blur text-white/60 hover:text-white hover:bg-white/20 transition-colors text-xs"
        aria-label="Dismiss contact buttons"
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 2l6 6M8 2l-6 6" />
        </svg>
      </button>

      {/* Text Us */}
      <a
        href="sms:+12105550123?body=Hi, I need help with probate"
        className="flex items-center gap-2 bg-[#0a2540] hover:bg-[#0d2f4f] text-white px-4 py-2.5 md:px-5 md:py-3 rounded-full shadow-lg transition-colors text-xs md:text-sm font-semibold"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
        Text Us
      </a>

      {/* Call Now */}
      <a
        href="tel:+12105550123"
        className="flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b8963f] text-[#0a2540] px-4 py-2.5 md:px-5 md:py-3 rounded-full shadow-lg transition-colors text-xs md:text-sm font-bold"
        style={{ fontFamily: 'Montserrat, sans-serif' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
        </svg>
        Call Now
      </a>
    </div>
  );
}
