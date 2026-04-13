import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Selling Inherited Property in Texas",
  description:
    "Complete guide to selling inherited property in Texas. Learn about probate requirements, deed transfers, capital gains, and how to transfer real estate after a death in San Antonio.",
  openGraph: {
    title: "Selling Inherited Property in Texas | ProbatesATX",
    description:
      "How to transfer and sell inherited real estate in Texas. Probate requirements, deed transfers, and legal guidance from a San Antonio attorney.",
    url: "/inherited-property",
  },
};

const breadcrumbData = {
  items: [
    { name: "Home", url: "https://probatesatx.com/" },
    {
      name: "Inherited Property",
      url: "https://probatesatx.com/inherited-property",
    },
  ],
};

export default function InheritedPropertyPage() {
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
            / Inherited Property
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-display)]">
            Selling Inherited Property in Texas
          </h1>
          <p className="mt-4 text-lg text-white/70 font-[family-name:var(--font-body)] max-w-2xl mx-auto">
            A complete guide to transferring, managing, and selling real estate
            you&apos;ve inherited in Texas.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose-custom space-y-8 text-gray-600 leading-relaxed font-[family-name:var(--font-body)]">
            <div>
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
                Inheriting Property in Texas: What You Need to Know
              </h2>
              <p>
                When a loved one passes away and leaves behind real property in
                Texas, the process of transferring that property to the rightful
                heirs can feel overwhelming. Whether you plan to keep the
                property, sell it, or rent it out, you&apos;ll need to navigate
                the legal process of getting clear title in your name first.
              </p>
              <p className="mt-4">
                The method for transferring inherited property depends on
                several factors: whether there was a valid will, the type and
                value of assets in the estate, and whether all heirs agree on
                the distribution. In most cases, some form of probate or legal
                filing is required before the property can be sold or
                refinanced.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
                Common Methods for Transferring Inherited Real Estate
              </h2>

              <div className="space-y-6">
                <div className="border-l-4 border-[#c9a84c] pl-6">
                  <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    Muniment of Title
                  </h3>
                  <p className="mt-2">
                    If the deceased left a valid will and there are no unpaid
                    debts (other than secured debts on real property), a
                    muniment of title is usually the fastest and most affordable
                    option. The court validates the will and orders it recorded
                    in the property records, effectively transferring the
                    property to the named beneficiary. This process typically
                    takes 6-8 weeks and starts at $2,500.
                  </p>
                  <a
                    href="/probate/muniment-of-title"
                    className="text-[#c9a84c] text-sm font-semibold hover:underline mt-2 inline-block"
                  >
                    Learn more about Muniment of Title &rarr;
                  </a>
                </div>

                <div className="border-l-4 border-[#c9a84c] pl-6">
                  <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    Independent Administration
                  </h3>
                  <p className="mt-2">
                    For larger or more complex estates, independent
                    administration gives the executor the authority to manage
                    estate assets, pay debts, and distribute property to heirs.
                    This is the most common form of probate in Texas and is
                    necessary when there are outstanding debts or when the
                    estate requires ongoing management before distribution.
                  </p>
                </div>

                <div className="border-l-4 border-[#c9a84c] pl-6">
                  <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    Affidavit of Heirship
                  </h3>
                  <p className="mt-2">
                    When there is no will, an affidavit of heirship can
                    sometimes be used to transfer real property without going to
                    court. This document, signed by disinterested witnesses who
                    knew the deceased and their family, establishes who the
                    legal heirs are. It is recorded in the county property
                    records and can be used by title companies to clear title.
                  </p>
                </div>

                <div className="border-l-4 border-[#c9a84c] pl-6">
                  <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)]">
                    Deed Transfers (TOD &amp; Lady Bird)
                  </h3>
                  <p className="mt-2">
                    Transfer on Death Deeds and Lady Bird Deeds are estate
                    planning tools that allow property to pass automatically
                    upon death without probate. If your loved one had one of
                    these in place, the transfer may already be handled. These
                    deeds are also excellent tools for planning your own estate
                    to help your heirs avoid probate.
                  </p>
                  <a
                    href="/estate-planning"
                    className="text-[#c9a84c] text-sm font-semibold hover:underline mt-2 inline-block"
                  >
                    Learn about estate planning options &rarr;
                  </a>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
                Steps to Sell Inherited Property in Texas
              </h2>
              <ol className="list-decimal list-inside space-y-3">
                <li>
                  <strong className="text-[#0a2540]">
                    Establish clear title
                  </strong>{" "}
                  -- Complete the appropriate probate process or legal filing to
                  transfer the property into your name.
                </li>
                <li>
                  <strong className="text-[#0a2540]">
                    Get a property appraisal
                  </strong>{" "}
                  -- Know the fair market value for tax purposes and to set a
                  competitive listing price.
                </li>
                <li>
                  <strong className="text-[#0a2540]">
                    Understand the tax implications
                  </strong>{" "}
                  -- Inherited property receives a &quot;stepped-up&quot; cost
                  basis, which can significantly reduce capital gains taxes when
                  you sell.
                </li>
                <li>
                  <strong className="text-[#0a2540]">
                    Resolve any liens or debts
                  </strong>{" "}
                  -- Ensure any outstanding mortgages, property taxes, or liens
                  are addressed before listing.
                </li>
                <li>
                  <strong className="text-[#0a2540]">List and sell</strong> --
                  Once you have clear title, you can sell the property like any
                  other real estate transaction.
                </li>
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
                Texas Homestead Protections
              </h2>
              <p>
                Texas law provides strong protections for homestead property.
                The homestead is generally exempt from most creditor claims and
                cannot be forced to be sold to pay the deceased person&apos;s
                debts. If the deceased&apos;s surviving spouse or minor children
                occupied the home, they have the right to continue living there
                regardless of what the will says. Understanding these
                protections is critical before making any decisions about
                inherited property.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-4">
                Common Challenges with Inherited Property
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  Multiple heirs who disagree about whether to sell or keep the
                  property
                </li>
                <li>
                  Unclear title due to decades of property passing without
                  proper legal filings
                </li>
                <li>
                  Outstanding property taxes or code violations on the property
                </li>
                <li>
                  Mortgage obligations that the heirs may not be able to assume
                </li>
                <li>
                  Properties in other counties or states requiring additional
                  legal filings
                </li>
              </ul>
            </div>
          </div>

          {/* Related Links */}
          <div className="mt-16 border-t border-gray-200 pt-10">
            <h3 className="text-xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-6">
              Related Resources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="/blog/sell-inherited-house-texas"
                className="block border border-gray-200 rounded-lg p-5 hover:border-[#c9a84c] transition-colors group"
              >
                <span className="text-xs uppercase tracking-wider text-[#c9a84c] font-semibold">
                  Blog
                </span>
                <h4 className="text-[#0a2540] font-semibold mt-1 group-hover:text-[#c9a84c] transition-colors">
                  How to Sell an Inherited House in Texas
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  Step-by-step guide with tax tips and timeline
                </p>
              </a>
              <a
                href="/probate/muniment-of-title"
                className="block border border-gray-200 rounded-lg p-5 hover:border-[#c9a84c] transition-colors group"
              >
                <span className="text-xs uppercase tracking-wider text-[#c9a84c] font-semibold">
                  Service
                </span>
                <h4 className="text-[#0a2540] font-semibold mt-1 group-hover:text-[#c9a84c] transition-colors">
                  Muniment of Title
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  The fastest way to transfer property with a valid will
                </p>
              </a>
            </div>
          </div>

          {/* CTA inline */}
          <div className="mt-12 bg-[#0a2540] rounded-xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-white font-[family-name:var(--font-display)] mb-3">
              Need Help Transferring Inherited Property?
            </h3>
            <p className="text-white/70 mb-6 font-[family-name:var(--font-body)]">
              We&apos;ll review your situation and recommend the fastest,
              most affordable path to clear title.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Free Consultation
              </Button>
              <Button
                variant="outline-light"
                size="lg"
                href="tel:+12105550123"
              >
                Call (210) 555-0123
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </>
  );
}
