import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the ProbatesATX team. 15+ years of experience helping San Antonio families with affordable, flat-fee probate. St. Mary's University School of Law graduate. Bilingual service.",
  openGraph: {
    title: "About the Attorney | ProbatesATX",
    description:
      "15+ years helping San Antonio families with affordable, flat-fee probate. Born and raised in San Antonio, St. Mary's University School of Law graduate.",
    url: "/about",
  },
};

const breadcrumbData = {
  items: [
    { name: "Home", url: "https://probatesatx.com/" },
    { name: "About", url: "https://probatesatx.com/about" },
  ],
};

const orgData = {
  name: "ProbatesATX",
  url: "https://probatesatx.com",
  description:
    "Affordable probate and estate planning services in San Antonio, Texas. 15+ years of experience.",
  telephone: "+1-210-555-0123",
  email: "info@probatesatx.com",
  streetAddress: "100 Dolorosa St, Suite 200",
  city: "San Antonio",
  state: "TX",
  postalCode: "78205",
};

export default function AboutPage() {
  return (
    <>
      <SchemaMarkup type="breadcrumb" data={breadcrumbData} />
      <SchemaMarkup type="organization" data={orgData} />

      {/* Page Hero */}
      <section className="bg-[#0a2540] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-white/50 mb-4 font-[family-name:var(--font-body)]">
            <a href="/" className="hover:text-[#c9a84c] transition-colors">
              Home
            </a>{" "}
            / About Us
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-display)]">
            About ProbatesATX
          </h1>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Photo placeholder */}
            <div className="bg-gray-100 rounded-xl aspect-[4/5] flex items-center justify-center text-gray-400 font-[family-name:var(--font-body)]">
              <div className="text-center">
                <svg
                  className="mx-auto mb-3 text-gray-300"
                  width="64"
                  height="64"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
                <p>Attorney Photo</p>
              </div>
            </div>

            {/* Bio text */}
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
                Meet Your Attorney
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
                Dedicated to Simple, Affordable Probate
              </h2>
              <div className="w-16 h-0.5 bg-[#c9a84c] mb-8" />

              <div className="space-y-5 text-gray-600 leading-relaxed font-[family-name:var(--font-body)]">
                <p>
                  For over 15 years, our team has been helping San Antonio
                  families navigate probate and estate planning with
                  straightforward, honest legal service. Born and raised right
                  here in San Antonio, we understand the unique needs of Bexar
                  County families and the local courthouse processes that can
                  make or break a probate case.
                </p>
                <p>
                  After graduating from{" "}
                  <strong className="text-[#0a2540]">
                    St. Mary&apos;s University School of Law
                  </strong>{" "}
                  -- San Antonio&apos;s own law school -- our founder began his
                  career handling complex estate litigation. But he quickly
                  realized something troubling: most families didn&apos;t need
                  complex legal strategies. They needed simple, affordable help
                  getting through one of the hardest times in their lives.
                </p>
                <p className="text-[#0a2540] font-semibold italic">
                  That realization changed everything.
                </p>
              </div>

              {/* Credentials */}
              <ul className="mt-8 space-y-3 text-sm text-gray-700 font-[family-name:var(--font-body)]">
                {[
                  [
                    "Education",
                    "St. Mary's University School of Law, San Antonio, TX",
                  ],
                  [
                    "Experience",
                    "15+ years exclusively in Texas probate and estate planning",
                  ],
                  ["Bar Membership", "State Bar of Texas"],
                  [
                    "Section Membership",
                    "Probate & Estate Planning Section, State Bar of Texas",
                  ],
                  ["Languages", "English and Spanish (fully bilingual)"],
                  [
                    "Jurisdiction",
                    "All Texas courts, with deep expertise in Bexar County",
                  ],
                ].map(([label, value]) => (
                  <li key={label} className="flex gap-2">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#c9a84c]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      <strong className="text-[#0a2540]">{label}:</strong>{" "}
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Our Story
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Why We Focus on Simple Probate Only
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="space-y-6 text-gray-600 leading-relaxed font-[family-name:var(--font-body)]">
            <p>
              Early in my career, I worked at a large estate litigation firm. I
              saw firsthand how families -- already grieving -- were billed
              thousands of dollars for legal work that could have been handled
              simply and affordably. Hourly billing turned straightforward
              probate cases into financial burdens. Families who just needed a
              will admitted to probate were charged for unnecessary motions,
              excessive correspondence, and drawn-out timelines.
            </p>

            <blockquote className="border-l-4 border-[#c9a84c] bg-white rounded-r-lg p-6 my-8 italic text-[#0a2540] text-lg font-[family-name:var(--font-display)]">
              &quot;I watched a family pay $12,000 to probate a simple will that
              should have cost a fraction of that. That was the day I decided to
              do things differently.&quot;
            </blockquote>

            <p>
              I left that firm and opened ProbatesATX with one mission: give
              every San Antonio family access to honest, flat-fee probate. No
              hourly billing. No surprise invoices. No unnecessary complexity.
              Just clear, competent legal help when you need it most.
            </p>

            <p>
              Because I grew up in San Antonio, I know the Bexar County
              Courthouse inside and out. I know the judges, the clerks, the
              processes. That local knowledge means your case moves faster, with
              fewer surprises. Whether you need a muniment of title, a small
              estate affidavit, or a full independent administration, I handle
              it with the same care and attention -- because every family
              deserves that.
            </p>

            <p>
              Today, we&apos;ve helped over 2,000 families settle their loved
              ones&apos; estates and plan for the future. And we do it all with
              the same simple promise: you&apos;ll know exactly what you&apos;re
              paying before we start, and we&apos;ll treat your family like our
              own.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
            What We Believe
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
            Every Family Deserves Affordable, Dignified Probate
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4 mb-6" />
          <p className="text-gray-600 leading-relaxed font-[family-name:var(--font-body)] text-lg">
            Our philosophy is simple: losing a loved one is hard enough. The
            legal process shouldn&apos;t make it harder. We believe in
            transparency, compassion, and respect -- every step of the way.
          </p>
        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20 md:py-24 bg-[#0a2540]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Our Commitment
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-display)]">
              Our Promise to You
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-[#c9a84c]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v22m5-18H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H7" />
                  </svg>
                ),
                title: "Flat Fees, Always",
                desc: "You'll know exactly what your case costs before we begin. No hourly billing, no hidden charges, no surprise invoices. The price we quote is the price you pay.",
              },
              {
                icon: (
                  <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-[#c9a84c]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Clear Communication",
                desc: "We return calls within 24 hours, explain every step in plain language, and keep you informed throughout the entire process. No legal jargon, no confusion.",
              },
              {
                icon: (
                  <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} className="text-[#c9a84c]">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                ),
                title: "Bilingual Service",
                desc: "Hablamos espanol. Our entire team is bilingual, so you can communicate comfortably in the language you prefer. Every document, every conversation.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center bg-white/5 rounded-xl p-8"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-white font-[family-name:var(--font-display)] mb-3">
                  {item.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Credentials
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Certifications &amp; Affiliations
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              "State Bar of Texas",
              "Probate & Estate Planning Section",
              "San Antonio Bar Association",
              "Super Lawyers Rising Star",
              "Avvo Top Attorney",
            ].map((badge) => (
              <span
                key={badge}
                className="px-6 py-3 bg-white border border-gray-200 rounded-lg text-sm font-medium text-[#0a2540] font-[family-name:var(--font-body)]"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              The People Behind the Practice
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Our Support Staff
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4 mb-4" />
            <p className="text-gray-600 font-[family-name:var(--font-body)]">
              Our dedicated team works behind the scenes to ensure every case is
              handled with care, efficiency, and attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Gonzalez",
                role: "Senior Paralegal",
                desc: "10+ years of experience in probate filings and estate documentation. Maria ensures every petition is prepared accurately and filed on time with the Bexar County Clerk.",
              },
              {
                name: "David Chen",
                role: "Legal Assistant",
                desc: "David coordinates client communications, manages case timelines, and handles document preparation. He's your first point of contact when you call our office.",
              },
              {
                name: "Sarah Mitchell",
                role: "Office Manager",
                desc: "Sarah keeps the office running smoothly, manages scheduling, and ensures every client receives prompt follow-up. She also handles billing and payment plans.",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="text-center border border-gray-200 rounded-xl p-8"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center text-gray-400 text-xs">
                  Photo
                </div>
                <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                  {member.name}
                </h3>
                <p className="text-[#c9a84c] text-sm font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </>
  );
}
