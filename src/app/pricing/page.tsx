import type { Metadata } from "next";
import PricingCard from "@/components/ui/PricingCard";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Accordion from "@/components/ui/Accordion";

export const metadata: Metadata = {
  title: "Flat-Fee Pricing",
  description:
    "Flat-fee probate and estate planning pricing in San Antonio. No hourly billing, no surprises. Muniment of Title from $2,500, Simple Will $750, Complete Estate Plan $1,200. Free consultation.",
  openGraph: {
    title: "Transparent Pricing | Flat-Fee Probate & Estate Planning",
    description:
      "No hourly billing. No surprise invoices. Know exactly what you'll pay for probate and estate planning in San Antonio.",
    url: "/pricing",
  },
};

const breadcrumbData = {
  items: [
    { name: "Home", url: "https://probatesatx.com/" },
    { name: "Pricing", url: "https://probatesatx.com/pricing" },
  ],
};

const pricingFAQ = [
  {
    question: "Are court filing fees included in your flat fees?",
    answer:
      "Court filing fees and publication costs are separate from our attorney fees, as they are paid directly to the county and newspaper. In Bexar County, probate filing fees typically range from $300 to $400, and publication costs run around $100 to $200. We'll provide a complete breakdown of all expected costs during your free consultation so there are no surprises.",
  },
  {
    question: 'What does "from" mean in your pricing?',
    answer:
      "The \"from\" price represents our starting rate for straightforward cases. Most cases fall at or near the starting price. In some situations -- such as estates with multiple properties, contested matters, or complex family dynamics -- the fee may be higher. We'll always quote your exact fee during your consultation before any work begins.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes, we offer interest-free payment plans for most services. We understand that legal fees on top of funeral expenses can be a burden. We'll work with you to find a payment schedule that fits your budget. Typically, we require a portion upfront and spread the remaining balance over two to three monthly installments.",
  },
  {
    question: "How do I know which service I need?",
    answer:
      "That's exactly what our free consultation is for. Every family's situation is different, and the right probate path depends on factors like whether there's a valid will, the types of assets involved, and whether all heirs agree. During your consultation, we'll review your situation, explain your options in plain language, and recommend the most efficient path forward.",
  },
  {
    question: "What if my case becomes more complicated than expected?",
    answer:
      "If unexpected complications arise -- such as a creditor claim, a missing heir, or a contested will -- we'll discuss the situation with you immediately. We'll explain what additional work is needed, provide a clear quote for the additional services, and let you decide how to proceed. We never perform work or charge fees without your explicit approval.",
  },
];

export default function PricingPage() {
  return (
    <>
      <SchemaMarkup type="breadcrumb" data={breadcrumbData} />

      {/* Page Hero */}
      <section className="bg-[#0a2540] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-white/50 mb-4 font-[family-name:var(--font-body)]">
            <a href="/" className="hover:text-[#c9a84c] transition-colors">
              Home
            </a>{" "}
            / Pricing
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-display)]">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-4 text-lg text-white/70 font-[family-name:var(--font-body)] max-w-2xl mx-auto">
            No hourly billing. No surprise invoices. Every service comes with a
            clear, flat fee that we discuss before any work begins.
          </p>
        </div>
      </section>

      {/* Probate Services Grid */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Probate Services
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Probate Pricing
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PricingCard
              title="Muniment of Title"
              price="$2,500"
              description="Simplest form of probate when there's a valid will and no unpaid debts."
              features={[
                "Court filing & hearing",
                "All document preparation",
                "Direct attorney access",
                "Bilingual service",
                "Complete in 6-8 weeks",
              ]}
              href="/contact"
              popular
            />
            <PricingCard
              title="Independent Administration"
              price="$3,500"
              description="Full probate administration for estates that need ongoing management."
              features={[
                "Application & court hearings",
                "Letters testamentary",
                "Inventory & appraisement",
                "Creditor notification",
                "Asset distribution guidance",
              ]}
              href="/contact"
            />
            <PricingCard
              title="Small Estate Affidavit"
              price="$1,500"
              description="For estates under $75,000 (excluding homestead and exempt property)."
              features={[
                "Affidavit preparation",
                "Court approval",
                "Asset transfer documents",
                "Bilingual service",
                "Complete in 4-6 weeks",
              ]}
              href="/contact"
            />
            <PricingCard
              title="Estate Plan Bundle"
              price="$1,200"
              description="Complete estate plan to protect your family and legacy."
              features={[
                "Last Will & Testament",
                "Durable Power of Attorney",
                "Medical Power of Attorney",
                "HIPAA Authorization",
                "Directive to Physicians",
                "Self-Proving Affidavit",
              ]}
              href="/contact"
            />
            <PricingCard
              title="Simple Will"
              price="$750"
              description="Individual will tailored to Texas law with self-proving affidavit."
              features={[
                "Simple Will drafted to TX law",
                "Self-Proving Affidavit",
                "One-on-one consultation",
                "Signing session",
                "Digital & physical copies",
              ]}
              href="/contact"
            />
            <PricingCard
              title="Estate Plan Review"
              price="$500"
              description="Review and update your existing estate plan to ensure it still meets your needs."
              features={[
                "Full document review",
                "Attorney consultation",
                "Written recommendations",
                "Update existing documents",
                "Digital copies provided",
              ]}
              href="/contact"
            />
          </div>

          <p className="text-center text-sm text-gray-500 mt-8 font-[family-name:var(--font-body)]">
            * Court filing fees and publication costs are separate and vary by
            county. We&apos;ll provide a complete cost breakdown during your
            consultation.
          </p>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              A La Carte
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Add-On Services
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4 mb-4" />
            <p className="text-gray-600 font-[family-name:var(--font-body)]">
              These services can be added to any package or purchased
              individually.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                name: "Affidavit of Heirship",
                desc: "Transfer real property without court involvement",
                price: "$1,000",
              },
              {
                name: "Determination of Heirship",
                desc: "Court-ordered heir identification for complex estates",
                price: "$4,000",
              },
              {
                name: "Transfer on Death Deed (TOD)",
                desc: "Transfer real property outside of probate",
                price: "$500",
              },
              {
                name: "Lady Bird Deed",
                desc: "Retain control while ensuring smooth transfer",
                price: "$500",
              },
              {
                name: "Probate Application Prep",
                desc: "Application preparation for filing",
                price: "$800",
              },
              {
                name: "Inventory & Appraisement",
                desc: "Detailed inventory of estate assets",
                price: "$750",
              },
              {
                name: "Executor Guidance Package",
                desc: "Step-by-step guidance for executors",
                price: "$500",
              },
              {
                name: "Powers of Attorney (Standalone)",
                desc: "Financial POA, Medical POA, or both",
                price: "$400",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-5"
              >
                <div>
                  <h4 className="font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500 font-[family-name:var(--font-body)]">
                    {item.desc}
                  </p>
                </div>
                <span className="text-lg font-bold text-[#c9a84c] shrink-0 ml-4">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Every Service Includes
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              What&apos;s Included
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              "Free initial consultation to discuss your situation and options",
              "Clear, written fee agreement before any work begins",
              "Direct attorney access -- talk to your attorney, not a receptionist",
              "Bilingual service in English and Spanish",
              "All document preparation and court filings",
              "Court representation at all required hearings",
              "Regular status updates via phone, email, or text",
              "Digital copies of all documents for your records",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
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
                <p className="text-gray-700 text-sm font-[family-name:var(--font-body)]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Flexible Options
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Payment Options
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Credit & Debit Cards", sub: "Visa, MC, Amex, Discover" },
              { label: "Check or Cash", sub: "Traditional payment accepted" },
              { label: "Payment Plans", sub: "Interest-free installments" },
              { label: "Digital Payments", sub: "Zelle, Venmo, bank transfers" },
            ].map((opt) => (
              <div
                key={opt.label}
                className="text-center bg-white border border-gray-200 rounded-lg p-6"
              >
                <h4 className="font-semibold text-[#0a2540] text-sm font-[family-name:var(--font-display)]">
                  {opt.label}
                </h4>
                <p className="text-xs text-gray-500 mt-1 font-[family-name:var(--font-body)]">
                  {opt.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No Surprise Guarantee */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="border-2 border-[#c9a84c] rounded-xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
              Our No Surprise Bills Guarantee
            </h3>
            <p className="text-gray-600 leading-relaxed font-[family-name:var(--font-body)]">
              We believe the legal profession has a trust problem -- and it
              starts with billing. That&apos;s why every engagement at
              ProbatesATX begins with a clear, written fee agreement. The price
              we quote is the price you pay. If your case turns out to require
              significantly more work than anticipated, we&apos;ll discuss it
              with you before proceeding -- and you&apos;ll always have the
              final say. We&apos;ve never sent a surprise invoice, and we never
              will.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              Common Questions
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              Pricing FAQ
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>
          <Accordion items={pricingFAQ} />
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </>
  );
}
