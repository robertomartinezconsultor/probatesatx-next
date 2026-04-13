import Button from "../ui/Button";

const services = [
  {
    title: "Muniment of Title",
    slug: "/probate/muniment-of-title",
    price: "$2,500",
    badge: "Most Popular",
    description:
      "The fastest way to transfer property when there is a valid will and no unpaid debts. Typically resolved in 30-45 days.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-[#c9a84c]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Independent Administration",
    slug: "/probate/independent-administration",
    price: "$3,500",
    badge: null,
    description:
      "Full court-supervised probate for estates with or without a will. We guide you through every step of the process.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-[#c9a84c]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    title: "Small Estate Affidavit",
    slug: "/probate/small-estate-affidavit",
    price: "$1,500",
    badge: "Best Value",
    description:
      "For estates valued under $75,000 with no will. A simple, cost-effective alternative to formal probate.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-[#c9a84c]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Estate Plan Bundle",
    slug: "/estate-planning/estate-plan-bundle",
    price: "$1,200",
    badge: null,
    description:
      "Will, power of attorney, medical directive, and more — everything you need to protect your family's future.",
    icon: (
      <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="text-[#c9a84c]">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export default function ServiceGrid() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
            What We Do Best
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <a
              key={s.title}
              href={s.slug}
              className="group relative flex flex-col bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:border-[#c9a84c]/40 transition-all duration-300"
            >
              {s.badge && (
                <span className="absolute -top-3 right-4 bg-[#c9a84c] text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full">
                  {s.badge}
                </span>
              )}
              <div className="mb-4">{s.icon}</div>
              <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed font-[family-name:var(--font-body)] mb-4 flex-1">
                {s.description}
              </p>
              <div className="mt-auto">
                <span className="block text-2xl font-bold text-[#c9a84c] font-[family-name:var(--font-display)] mb-3">
                  {s.price}
                </span>
                <span className="text-sm font-semibold text-[#0a2540] group-hover:text-[#c9a84c] transition-colors">
                  Learn More &rarr;
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="md" href="/probate">
            View All 14 Services
          </Button>
        </div>
      </div>
    </section>
  );
}
