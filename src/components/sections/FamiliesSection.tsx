import Image from "next/image";
import Link from "next/link";

const checklist = [
  { text: "Children managing a parent's estate", href: "/probate/independent-administration" },
  { text: "Surviving spouses transferring property", href: "/probate/muniment-of-title" },
  { text: "Siblings working together on estate", href: "/probate/determination-of-heirship" },
  { text: "Families with real estate", href: "/estate-planning/deed-transfers" },
  { text: "Spanish-speaking families", href: "/es" },
  { text: "Anyone overwhelmed by probate", href: "/contact" },
];

export default function FamiliesSection() {
  return (
    <section className="py-20 md:py-24 bg-[#f9f7f4]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photo — clickable */}
          <Link
            href="/about"
            className="group relative block rounded-2xl shadow-xl overflow-hidden aspect-[4/3]"
          >
            <Image
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=700&q=80"
              alt="San Antonio family reviewing probate documents"
              fill
              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-6 pb-6 pt-16">
              <p className="text-[#c9a84c] font-semibold text-sm tracking-wide">
                Real San Antonio Families
              </p>
              <p className="text-white/90 text-xs mt-1">
                250+ families guided through probate
              </p>
            </div>
          </Link>

          {/* Content */}
          <div>
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold mb-4">
              Who We Help
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight font-[family-name:var(--font-display)] antialiased leading-tight">
              We Understand What You&apos;re Going Through
            </h2>

            <div className="w-16 h-1 bg-[#c9a84c] rounded-full mt-6 mb-6" />

            <p className="text-[#6e6e73] leading-relaxed text-[17px] font-[family-name:var(--font-body)] mb-8">
              Losing a loved one is one of the hardest experiences in life.
              The last thing you need is the stress of navigating a complex
              legal process alone. We&apos;re here to carry that burden for
              you — with compassion, clarity, and a flat fee you can count on.
            </p>

            {/* Checklist */}
            <ul className="space-y-0 mb-10">
              {checklist.map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.href}
                    className={`group/item flex items-center gap-4 py-3.5 hover:bg-[#c9a84c]/5 -mx-3 px-3 rounded-lg transition-colors duration-200 ${
                      i < checklist.length - 1
                        ? "border-b border-gray-200/80"
                        : ""
                    }`}
                  >
                    {/* Gold checkmark circle */}
                    <span className="flex-shrink-0 flex h-6 w-6 items-center justify-center rounded-full bg-[#c9a84c]/10">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#c9a84c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span className="flex-1 text-[#1d1d1f] text-sm leading-relaxed font-[family-name:var(--font-body)]">
                      {item.text}
                    </span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c9a84c"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="opacity-0 group-hover/item:opacity-100 transition-opacity duration-200 flex-shrink-0"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Two CTAs */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-block bg-[#c9a84c] hover:bg-[#b8973f] text-white font-semibold text-sm tracking-wide px-8 py-3.5 rounded-lg transition-colors duration-200 font-[family-name:var(--font-body)]"
              >
                Free Consultation
              </Link>
              <a
                href="tel:+12105550123"
                className="inline-block border-2 border-[#c9a84c] text-[#c9a84c] hover:bg-[#c9a84c] hover:text-white font-semibold text-sm tracking-wide px-8 py-3.5 rounded-lg transition-colors duration-200 font-[family-name:var(--font-body)]"
              >
                Call (210) 555-0123
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
