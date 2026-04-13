"use client";

import { useState, useEffect } from "react";
import { IconPhone } from "../ui/Icons";

export default function MobileBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <>
      {/* Spacer to prevent content from being hidden behind fixed bar */}
      <div className="h-[68px] md:hidden" />

      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
        {/* Gold top border */}
        <div className="h-[3px] bg-[#c9a84c]" />

        <div className="bg-[#0a2540] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
          {/* Text */}
          <div className="min-w-0">
            <p className="text-white font-semibold text-sm leading-tight truncate">
              Free Consultation
            </p>
            <p className="text-white/60 text-xs mt-0.5">
              We respond within 1 hour
            </p>
          </div>

          {/* CTA */}
          <a
            href="tel:+12105550123"
            className="flex-shrink-0 inline-flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b8963f] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <IconPhone size={16} />
            Call Now
          </a>
        </div>
      </div>
    </>
  );
}
