import type { Metadata } from "next";
import Accordion from "@/components/ui/Accordion";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Texas probate, estate planning, costs, timelines, and working with ProbatesATX in San Antonio. Get clarity on the probate process.",
  openGraph: {
    title: "Probate FAQ | ProbatesATX",
    description:
      "Get answers to common Texas probate questions. Costs, timelines, processes, and more.",
    url: "/faq",
  },
};

const aboutProbate = [
  {
    question: "How much does probate cost in San Antonio, TX?",
    answer:
      "Probate costs in San Antonio typically range from $1,000 to $5,000 in attorney fees, depending on the complexity of the estate and the type of probate required. Court filing fees in Bexar County run approximately $300 to $400, and newspaper publication costs add another $100 to $200. At ProbatesATX, we offer flat-fee pricing so you know your exact cost upfront -- a muniment of title starts at $2,500 and a small estate affidavit starts at $1,500.",
  },
  {
    question: "Do I need a lawyer to probate a will in Texas?",
    answer:
      "While Texas law does not strictly require an attorney for all probate matters, it is strongly recommended. Probate involves court filings, legal deadlines, and procedural requirements that can be difficult to navigate without legal training. Mistakes can cause significant delays, added expense, and even the denial of your application. Most Bexar County judges expect represented parties.",
  },
  {
    question: "What is a Muniment of Title?",
    answer:
      "A Muniment of Title is a simplified probate process in Texas used when there is a valid will and no unpaid debts (other than secured debts on real property). The court validates the will and orders it to serve as a transfer document for the deceased's assets. It avoids the need for a full administration and is typically the fastest and most affordable probate option.",
  },
  {
    question: "What documents do I need to start the probate process?",
    answer:
      "To begin probate in Texas, you'll typically need the original will (if one exists), a certified death certificate, information about the deceased's assets and debts, and identification for the person applying to be executor or administrator. Additional helpful documents include property deeds, bank and investment account statements, vehicle titles, and life insurance policies.",
  },
  {
    question: "What is the difference between probate and estate administration?",
    answer:
      "Probate is the court process of validating a will and authorizing someone (the executor or administrator) to act on behalf of the estate. Estate administration is the broader process of managing and distributing the deceased person's assets, paying debts, filing final tax returns, and closing accounts. Probate is one step within estate administration.",
  },
  {
    question: "Can probate be done without going to court in Texas?",
    answer:
      "Some probate alternatives in Texas can minimize or avoid full court proceedings. A small estate affidavit may be used for estates valued under $75,000 (excluding homestead and exempt property). An affidavit of heirship can transfer real property without any court involvement at all. However, most probate cases require at least one court hearing. We attend the hearing on your behalf.",
  },
];

const costsTimeline = [
  {
    question: "How long does simple probate take in Bexar County?",
    answer:
      "A straightforward probate case in Bexar County typically takes 3 to 6 months from filing to completion. A muniment of title can often be completed in as little as 6 to 8 weeks. Independent administration cases usually take 4 to 6 months. Timelines can vary based on court schedules, the complexity of assets, and whether any issues arise during the process.",
  },
  {
    question: "Can I probate a will years after the death in Texas?",
    answer:
      "In Texas, a will should ideally be filed for probate within four years of the date of death. After four years, you can still file, but the court can only admit the will as a muniment of title -- not for full administration. You must also prove you were not at fault for the delay. If more than four years have passed, you may need to pursue alternative methods such as a determination of heirship.",
  },
  {
    question: "What happens to a house in probate in Texas?",
    answer:
      "When a house goes through probate in Texas, the court determines the rightful heir or beneficiary based on the will or intestacy laws. The homestead property receives special protections under Texas law -- it's exempt from most creditor claims and cannot be forced to be sold to pay debts. Once probate is complete, the property is transferred to the heir through a court order, deed, or muniment of title.",
  },
  {
    question: "Are court filing fees included in your flat fees?",
    answer:
      "Court filing fees and publication costs are separate from our attorney fees, as they are paid directly to the county and newspaper. In Bexar County, probate filing fees typically range from $300 to $400, and publication costs run around $100 to $200. We'll provide a complete breakdown of all expected costs during your free consultation.",
  },
];

const estatePlanning = [
  {
    question: "What should be in my estate plan?",
    answer:
      "A comprehensive estate plan in Texas should include, at minimum, a last will and testament, a durable power of attorney for financial matters, a medical power of attorney, a HIPAA authorization, and a directive to physicians (living will). Depending on your situation, you may also benefit from a revocable living trust, transfer on death deeds for real property, and beneficiary designations on financial accounts.",
  },
  {
    question: "How often should I update my estate plan?",
    answer:
      "You should review your estate plan every 3 to 5 years, or whenever a major life event occurs. Key triggers for updates include marriage, divorce, the birth or adoption of a child, the death of a beneficiary or executor, significant changes in your financial situation, moving to a new state, or changes in tax laws.",
  },
  {
    question: "What is a power of attorney?",
    answer:
      "A power of attorney is a legal document that authorizes someone you trust (your 'agent') to make decisions on your behalf. A durable power of attorney for financial matters allows your agent to manage your finances. A medical power of attorney designates someone to make healthcare decisions for you when you cannot. Both are essential components of any estate plan.",
  },
  {
    question: "What is a Lady Bird Deed?",
    answer:
      "A Lady Bird deed (also called an enhanced life estate deed) is a special type of deed used in Texas that allows a property owner to transfer real estate to a beneficiary upon death while retaining full control during their lifetime. Unlike a regular life estate, the owner can sell, mortgage, or lease the property without the beneficiary's consent. It avoids probate for that property.",
  },
];

const ourProcess = [
  {
    question: "Do you offer free consultations?",
    answer:
      "Yes, we offer a completely free, no-obligation initial consultation for all prospective clients. During this consultation, we'll discuss your situation, explain your legal options in plain language, and provide a clear, flat-fee quote. The consultation can be done in person, by phone, or via video call -- whichever is most convenient.",
  },
  {
    question: "Do you speak Spanish?",
    answer:
      "Yes, our entire team is fully bilingual in English and Spanish. We can conduct consultations, prepare documents, and handle all communications in the language you're most comfortable with. Nuestro sitio web tambien esta disponible en espanol.",
  },
  {
    question: "Can you handle my case remotely?",
    answer:
      "Yes, we handle many cases remotely via phone, email, and video conferencing. Document signing can be done through authorized notary services in your area. For court hearings in Bexar County, we attend on your behalf so you generally don't need to appear in person unless the judge specifically requires it.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "Our office is located in San Antonio, and we primarily serve Bexar County and the surrounding areas including New Braunfels, Seguin, Boerne, Helotes, Universal City, Schertz, and Cibolo. However, we are licensed to practice throughout the entire state of Texas and regularly handle probate cases in other Texas counties.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started is simple. Call us at (210) 555-0123 or fill out the contact form on our website to schedule your free consultation. During that first conversation, we'll listen to your situation, answer your questions, and provide a clear recommendation along with a flat-fee quote. Most clients have their case started within a few days of their initial consultation.",
  },
];

const allFaqItems = [
  ...aboutProbate,
  ...costsTimeline,
  ...estatePlanning,
  ...ourProcess,
];

export default function FAQPage() {
  return (
    <>
      <SchemaMarkup type="faq" data={{ items: allFaqItems }} />
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: "Home", url: "https://probatesatx.com/" },
            { name: "FAQ", url: "https://probatesatx.com/faq" },
          ],
        }}
      />

      {/* Page Hero */}
      <section className="bg-[#0a2540] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm text-white/50 mb-4 font-[family-name:var(--font-body)]">
            <a href="/" className="hover:text-[#c9a84c] transition-colors">
              Home
            </a>{" "}
            / FAQ
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-display)]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 text-lg text-white/70 font-[family-name:var(--font-body)] max-w-2xl mx-auto">
            Get clear, honest answers about the probate process, costs,
            timelines, and what to expect when working with our firm.
          </p>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { label: "About Probate", href: "#about-probate" },
              { label: "Costs & Timeline", href: "#costs-timeline" },
              { label: "Estate Planning", href: "#estate-planning" },
              { label: "Our Process", href: "#our-process" },
            ].map((cat) => (
              <a
                key={cat.href}
                href={cat.href}
                className="px-4 py-2 text-sm font-medium text-[#0a2540] bg-gray-100 rounded-full hover:bg-[#c9a84c] hover:text-white transition-colors font-[family-name:var(--font-body)]"
              >
                {cat.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Probate */}
      <section id="about-probate" className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
            About Probate
          </h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mb-8" />
          <Accordion items={aboutProbate} />
        </div>
      </section>

      {/* Costs & Timeline */}
      <section id="costs-timeline" className="py-16 md:py-20 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
            Costs &amp; Timeline
          </h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mb-8" />
          <Accordion items={costsTimeline} />
        </div>
      </section>

      {/* Estate Planning */}
      <section id="estate-planning" className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
            Estate Planning
          </h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mb-8" />
          <Accordion items={estatePlanning} />
        </div>
      </section>

      {/* Our Process */}
      <section id="our-process" className="py-16 md:py-20 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
            Our Process
          </h2>
          <div className="w-12 h-0.5 bg-[#c9a84c] mb-8" />
          <Accordion items={ourProcess} />
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </>
  );
}
