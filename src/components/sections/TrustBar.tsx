import Link from "next/link";

const BADGES = [
  {
    label: "Google Guaranteed",
    color: "#4285f4",
    href: "https://g.page/probatesatx",
    external: true,
    icon: (
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="14" fontWeight="700" fontFamily="-apple-system, system-ui, sans-serif">
        G
      </text>
    ),
  },
  {
    label: "Texas State Bar",
    color: "#0a2540",
    href: "https://www.texasbar.com",
    external: true,
    icon: (
      <g transform="translate(12, 8)" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 0L0 4v2h16V4L8 0z" />
        <line x1="2" y1="6" x2="2" y2="12" />
        <line x1="6" y1="6" x2="6" y2="12" />
        <line x1="10" y1="6" x2="10" y2="12" />
        <line x1="14" y1="6" x2="14" y2="12" />
        <line x1="0" y1="12" x2="16" y2="12" />
      </g>
    ),
  },
  {
    label: "BBB Accredited",
    color: "#1d3461",
    href: "https://www.bbb.org",
    external: true,
    icon: (
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="14" fontWeight="700" fontFamily="-apple-system, system-ui, sans-serif">
        B
      </text>
    ),
  },
  {
    label: "Avvo Rated 10/10",
    color: "#0d9488",
    href: "https://www.avvo.com",
    external: true,
    icon: (
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="central" fill="white" fontSize="14" fontWeight="700" fontFamily="-apple-system, system-ui, sans-serif">
        A
      </text>
    ),
  },
  {
    label: "4.9 Google Reviews",
    color: "#d97706",
    href: "https://g.page/probatesatx",
    external: true,
    icon: (
      <polygon
        points="16,6 18.5,11 24,11.8 20,15.6 21,21 16,18.3 11,21 12,15.6 8,11.8 13.5,11"
        transform="translate(-4, -4) scale(0.75)"
        fill="white"
        stroke="none"
      />
    ),
  },
  {
    label: "100% Confidential",
    color: "#16a34a",
    href: "/privacy",
    external: false,
    icon: (
      <g transform="translate(10, 8)" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="7" width="10" height="8" rx="1.5" />
        <path d="M3 7V4.5a3 3 0 0 1 6 0V7" />
      </g>
    ),
  },
];

export default function TrustBar() {
  return (
    <section
      className="w-full py-6"
      style={{
        backgroundColor: "#faf8f5",
        borderTop: "1px solid #c9a84c30",
        borderBottom: "1px solid #c9a84c30",
      }}
    >
      <div
        className="max-w-6xl mx-auto px-4 flex items-center gap-6 sm:gap-8 sm:justify-center overflow-x-auto"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {BADGES.map((badge) => {
          const inner = (
            <>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                className="rounded-full"
                style={{ backgroundColor: badge.color }}
              >
                {badge.icon}
              </svg>
              <span
                className="text-center leading-tight whitespace-nowrap group-hover:underline"
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  color: "#4b5563",
                }}
              >
                {badge.label}
              </span>
            </>
          );

          const className =
            "group flex flex-col items-center gap-2 flex-shrink-0 hover:scale-105 transition-transform duration-200";

          if (badge.external) {
            return (
              <a
                key={badge.label}
                href={badge.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                style={{ minWidth: "80px" }}
              >
                {inner}
              </a>
            );
          }

          return (
            <Link
              key={badge.label}
              href={badge.href}
              className={className}
              style={{ minWidth: "80px" }}
            >
              {inner}
            </Link>
          );
        })}
      </div>

      {/* Hide scrollbar for WebKit */}
      <style>{`
        .overflow-x-auto::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}
