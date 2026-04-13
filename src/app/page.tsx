import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import FamiliesSection from "@/components/sections/FamiliesSection";
import ServiceGrid from "@/components/sections/ServiceGrid";
import ProbateQuiz from "@/components/sections/ProbateQuiz";
import StatsBar from "@/components/sections/StatsBar";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import BlogGrid from "@/components/sections/BlogGrid";
import AreasServed from "@/components/sections/AreasServed";
import CTABanner from "@/components/sections/CTABanner";
import SocialProofToast from "@/components/sections/SocialProofToast";
import MobileBar from "@/components/sections/MobileBar";
import StepFlow from "@/components/ui/StepFlow";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

const faqSchema = {
  items: [
    {
      question: "How much does probate cost in San Antonio?",
      answer:
        "Our flat-fee probate services start at $1,500 for simple affidavits and $2,500 for full will probate. Unlike most firms that charge by the hour ($250-$400/hr), you know your full cost upfront. Court filing fees are typically an additional $350-$500 paid to Bexar County.",
    },
    {
      question: "How long does probate take in Bexar County?",
      answer:
        "Most uncontested probate cases in Bexar County take 3-6 months from filing to close. Muniment of Title cases can often be completed in 30-60 days. We only handle uncontested cases, which means faster timelines.",
    },
    {
      question: "Do I need a lawyer to probate a will in Texas?",
      answer:
        "In Texas, you are legally required to have an attorney represent an estate in probate court — with limited exceptions for very small estates using a Small Estate Affidavit.",
    },
    {
      question: "What is Muniment of Title?",
      answer:
        "Muniment of Title is Texas's fastest and most affordable probate option. You may qualify if there is a valid will and no unsecured debts. We can often complete the process in 30-45 days.",
    },
    {
      question: "Can I avoid probate in Texas?",
      answer:
        "Yes. Common strategies include Transfer on Death Deeds, joint ownership with right of survivorship, payable-on-death accounts, and revocable living trusts.",
    },
  ],
};

const processSteps = [
  {
    number: "01",
    title: "Free Consultation",
    description:
      "Call or submit our form. We review your case at no charge and tell you exactly what you need.",
  },
  {
    number: "02",
    title: "Flat-Fee Agreement",
    description:
      "You know the full price upfront. No hourly billing. No surprise invoices. Ever.",
  },
  {
    number: "03",
    title: "We Handle Everything",
    description:
      "We prepare all documents, file with Bexar County Probate Court, and manage the entire process.",
  },
  {
    number: "04",
    title: "Case Closed",
    description:
      "Most cases complete in 3-6 months. Assets transferred. You move forward with peace of mind.",
  },
];

export default function Home() {
  return (
    <>
      <SchemaMarkup type="faq" data={faqSchema} />

      {/* 1. Hero — Full viewport, video bg, emotional headline */}
      <Hero />

      {/* 2. Trust Bar — Google, BBB, Avvo, State Bar badges */}
      <TrustBar />

      {/* 3. Who We Help — Emotional, photo-driven */}
      <FamiliesSection />

      {/* 4. How It Works — 4 steps on navy */}
      <section className="py-24 bg-navy">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Simple Process
            </span>
            <h2 className="text-white tracking-tight">
              How It Works — 4 Easy Steps
            </h2>
          </div>
          <div className="[&_h3]:text-white [&_p]:text-white/60 [&_span]:text-white">
            <StepFlow steps={processSteps} />
          </div>
        </div>
      </section>

      {/* 5. Services — Top 4 with prices */}
      <ServiceGrid />

      {/* 6. Quiz — Interactive "Which service do you need?" */}
      <section className="py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Find Your Answer in 60 Seconds
            </span>
            <h2 className="tracking-tight">
              Which Probate Service Do You Need?
            </h2>
          </div>
          <ProbateQuiz />
        </div>
      </section>

      {/* 7. Stats — Counter animation */}
      <StatsBar />

      {/* 8. Testimonials — With photos + Google badges */}
      <TestimonialCarousel />

      {/* 9. Value Props — 5 pillars */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Why ProbatesATX
            </span>
            <h2 className="tracking-tight">
              The San Antonio Probate Difference
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            {[
              {
                icon: (
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1v22m5-18H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H7" />
                  </svg>
                ),
                title: "Flat-Fee Pricing",
                desc: "Know your full cost upfront. No hourly billing, no hidden fees.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Uncontested Only",
                desc: "Focused expertise means faster timelines and lower costs.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "San Antonio Native",
                desc: "We know the local courts, the judges, and the community.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Fast & Efficient",
                desc: "Most cases close in 3-6 months. We don't sit on files.",
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                ),
                title: "Bilingual",
                desc: "Fluent English and Spanish. Se habla Espanol.",
              },
            ].map((v) => (
              <div key={v.title} className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-off-white flex items-center justify-center text-gold mb-4">
                  {v.icon}
                </div>
                <h3 className="text-sm font-semibold text-text tracking-tight mb-2 font-[family-name:var(--font-display)]">
                  {v.title}
                </h3>
                <p className="text-xs leading-relaxed text-text-secondary">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Blog Preview */}
      <section className="py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Probate Knowledge
            </span>
            <h2 className="tracking-tight">From Our Blog</h2>
          </div>
          <BlogGrid />
        </div>
      </section>

      {/* 11. Areas Served — Local SEO */}
      <section className="py-24 bg-off-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Service Area
            </span>
            <h2 className="tracking-tight">
              Serving San Antonio &amp; Bexar County
            </h2>
          </div>
          <AreasServed />
        </div>
      </section>

      {/* 12. CTA Banner */}
      <CTABanner />

      {/* 13. Contact Form */}
      <section className="py-24 bg-white" id="consultation">
        <div className="max-w-xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Get In Touch
            </span>
            <h2 className="tracking-tight">Request Your Free Consultation</h2>
            <p className="mt-4 text-sm text-text-secondary max-w-md mx-auto">
              Fill out the form below and we will reach out within one business day. Or call us directly.
            </p>
          </div>

          <form
            action="https://api.web3forms.com/submit"
            method="POST"
            className="space-y-5"
          >
            <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_KEY" />
            <input type="hidden" name="subject" value="New Consultation — ProbatesATX" />
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-text mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition bg-white"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-text mb-1.5">
                  Phone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition bg-white"
                  placeholder="(210) 555-0000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-text mb-1.5">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition bg-white"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="service" className="block text-xs font-medium text-text mb-1.5">
                Service Needed
              </label>
              <select
                id="service"
                name="service"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition bg-white"
              >
                <option value="">Select a service...</option>
                <optgroup label="Probate">
                  <option value="muniment">Muniment of Title</option>
                  <option value="independent">Independent Administration</option>
                  <option value="small-estate">Small Estate Affidavit</option>
                  <option value="affidavit-heirship">Affidavit of Heirship</option>
                </optgroup>
                <optgroup label="Estate Planning">
                  <option value="simple-will">Simple Will</option>
                  <option value="estate-bundle">Estate Plan Bundle</option>
                  <option value="living-trust">Living Trust</option>
                </optgroup>
                <option value="not-sure">Not Sure — Need Guidance</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-medium text-text mb-1.5">
                Brief Description
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold transition bg-white resize-none"
                placeholder="Tell us about your situation..."
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                required
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-gold focus:ring-gold"
              />
              <label htmlFor="consent" className="text-xs text-text-secondary leading-relaxed">
                I consent to ProbatesATX contacting me regarding my inquiry. Your information is confidential.
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gold text-white text-sm font-semibold rounded-xl hover:bg-gold-dark active:scale-[0.98] transition-all"
            >
              Request Free Consultation
            </button>

            <p className="text-center text-xs text-text-secondary">
              Or call directly: <a href="tel:+12105550123" className="text-gold font-medium">(210) 555-0123</a>
            </p>
          </form>
        </div>
      </section>

      {/* Floating elements */}
      <SocialProofToast />
      <MobileBar />
    </>
  );
}
