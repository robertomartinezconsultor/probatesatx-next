"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const MESSAGES = [
  { name: "Maria G.", area: "North SA", service: "Will Probate" },
  { name: "The Thompson Family", area: "Stone Oak", service: "Independent Administration" },
  { name: "Roberto V.", area: "South Side", service: "Muniment of Title" },
  { name: "Linda K.", area: "Alamo Heights", service: "Estate Planning" },
  { name: "Carlos M.", area: "Helotes", service: "Small Estate Affidavit" },
  { name: "Sarah W.", area: "Shavano Park", service: "Free Consultation" },
];

export default function SocialProofToast() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleShow = useCallback(
    (delay: number) => {
      timeoutRef.current = setTimeout(() => {
        setIndex((i) => (i + 1) % MESSAGES.length);
        setVisible(true);
        timeoutRef.current = setTimeout(() => {
          setVisible(false);
          const nextDelay = 15000 + Math.random() * 10000;
          scheduleShow(nextDelay);
        }, 4000);
      }, delay);
    },
    []
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (sessionStorage.getItem("sp_dismissed") === "1") {
      setDismissed(true);
      return;
    }
    scheduleShow(8000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [scheduleShow]);

  const dismiss = () => {
    setDismissed(true);
    setVisible(false);
    sessionStorage.setItem("sp_dismissed", "1");
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  if (dismissed) return null;

  const msg = MESSAGES[index];

  return (
    <div
      className={`
        fixed z-50 bottom-28 sm:bottom-24 left-4 sm:left-6
        max-w-sm w-[calc(100%-2rem)] sm:w-auto
        transition-all duration-300 ease-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}
      `}
    >
      <div className="bg-white rounded-2xl shadow-2xl border-l-4 border-green-500 px-5 py-4 flex items-start gap-3.5">
        {/* Green checkmark */}
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-green-50 flex items-center justify-center mt-0.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <p
            className="text-sm leading-snug"
            style={{ color: "#0a2540", fontWeight: 600, letterSpacing: "-0.02em" }}
          >
            {msg.name} from {msg.area}
          </p>
          <p
            className="text-sm leading-snug"
            style={{ color: "#0a2540", fontWeight: 400, letterSpacing: "0.01em" }}
          >
            just requested a free consultation
          </p>
          <p
            className="text-xs mt-1 text-gray-400"
            style={{ letterSpacing: "0.01em" }}
          >
            Bexar County &middot; {msg.service}
          </p>
        </div>

        {/* Dismiss */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss notification"
          className="flex-shrink-0 text-gray-300 hover:text-gray-500 transition-colors duration-150 cursor-pointer -mt-1 -mr-1"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  );
}
