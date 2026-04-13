import type { Metadata } from "next";
import CTABanner from "@/components/sections/CTABanner";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact Us | Free Consultation",
  description:
    "Contact ProbatesATX in San Antonio for a free probate consultation. Call (210) 555-0123 or fill out our form. Affordable flat-fee probate help from a local bilingual attorney.",
  openGraph: {
    title: "Contact Us | Free Consultation | ProbatesATX",
    description:
      "Get a free probate consultation with ProbatesATX in San Antonio. Call (210) 555-0123 today.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: "Home", url: "https://probatesatx.com/" },
            { name: "Contact", url: "https://probatesatx.com/contact" },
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
            / Contact Us
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-[family-name:var(--font-display)]">
            Get Your Free Consultation
          </h1>
          <p className="mt-4 text-lg text-white/70 font-[family-name:var(--font-body)] max-w-2xl mx-auto">
            Fill out the form below, call us, or book online. We respond within
            one business day.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form - 2 cols */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[#0a2540] font-[family-name:var(--font-display)] mb-1">
                Send Us a Message
              </h2>
              <div className="w-12 h-0.5 bg-[#c9a84c] mb-6" />
              <p className="text-gray-600 mb-8 font-[family-name:var(--font-body)]">
                Fill out the form below and we will get back to you within one
                business day. All consultations are free and confidential.
              </p>

              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                className="space-y-6"
              >
                <input
                  type="hidden"
                  name="access_key"
                  value="YOUR_WEB3FORMS_KEY"
                />
                <input
                  type="hidden"
                  name="subject"
                  value="New ProbatesATX Contact"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                      placeholder="(210) 555-0000"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition"
                    placeholder="you@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                  >
                    Service Interested In
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition bg-white"
                  >
                    <option value="">-- Select a Service --</option>
                    <option value="muniment">Muniment of Title</option>
                    <option value="independent">
                      Independent Administration
                    </option>
                    <option value="small-estate">
                      Small Estate Affidavit
                    </option>
                    <option value="estate-plan">Estate Plan Bundle</option>
                    <option value="simple-will">Simple Will</option>
                    <option value="deed">Deed Transfer (TOD/Lady Bird)</option>
                    <option value="other">Other / Not Sure</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#0a2540] mb-1 font-[family-name:var(--font-body)]"
                  >
                    Brief Description
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a84c] focus:border-transparent transition resize-none"
                    placeholder="Tell us a little about your situation..."
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    name="consent"
                    required
                    className="mt-1 h-4 w-4 rounded border-gray-300 text-[#c9a84c] focus:ring-[#c9a84c]"
                  />
                  <label
                    htmlFor="consent"
                    className="text-xs text-gray-500 font-[family-name:var(--font-body)] leading-relaxed"
                  >
                    I consent to ProbatesATX contacting me regarding my inquiry.
                    I understand that submitting this form does not create an
                    attorney-client relationship.
                  </label>
                </div>

                <Button variant="primary" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Sidebar - Contact Info */}
            <div className="space-y-8">
              <h3 className="text-xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
                Contact Information
              </h3>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-[#0a2540] rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#c9a84c]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a2540] text-sm">
                    Phone
                  </h4>
                  <a
                    href="tel:+12105550123"
                    className="text-[#c9a84c] font-semibold hover:underline"
                  >
                    (210) 555-0123
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-[#0a2540] rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#c9a84c]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a2540] text-sm">
                    Email
                  </h4>
                  <a
                    href="mailto:info@probatesatx.com"
                    className="text-[#c9a84c] hover:underline text-sm"
                  >
                    info@probatesatx.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-[#0a2540] rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#c9a84c]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a2540] text-sm">
                    Office Address
                  </h4>
                  <p className="text-gray-600 text-sm">
                    100 Dolorosa St, Suite 200
                    <br />
                    San Antonio, TX 78205
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 bg-[#0a2540] rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#c9a84c]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-[#0a2540] text-sm">
                    Office Hours
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Mon - Fri: 9:00 AM - 5:00 PM
                    <br />
                    Saturday: By Appointment
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>

              {/* Spanish CTA */}
              <div className="bg-[#fafafa] border-l-3 border-l-[#c9a84c] rounded-r-lg p-5 border-l-4">
                <h4 className="font-semibold text-[#0a2540] font-[family-name:var(--font-display)] mb-1">
                  Se Habla Espanol
                </h4>
                <p className="text-sm text-gray-600 font-[family-name:var(--font-body)]">
                  Ofrecemos servicios en espanol.{" "}
                  <a
                    href="/es"
                    className="text-[#c9a84c] font-semibold hover:underline"
                  >
                    Visite nuestra pagina en espanol &rarr;
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-[#0a2540]">
        <iframe
          title="ProbatesATX Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3474.123456789!2d-98.4936!3d29.4241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjnCsDI1JzI2LjgiTiA5OMKwMjknMzcuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full"
        />
      </section>

      {/* Cal.com Booking */}
      <section className="py-20 md:py-24 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
            Book Online
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
            Schedule Your Free Consultation
          </h2>
          <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4 mb-6" />
          <p className="text-gray-600 mb-10 font-[family-name:var(--font-body)]">
            Choose a time that works for you. 15-minute phone or video
            consultations available.
          </p>
          {/* CalEmbed placeholder -- replace with Cal.com embed component */}
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-xl p-12 text-gray-400 font-[family-name:var(--font-body)]">
            <p className="text-lg font-medium mb-2">
              Cal.com Booking Widget
            </p>
            <p className="text-sm">
              Add CalEmbed component here with your Cal.com scheduling link
            </p>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold font-[family-name:var(--font-body)] mb-3">
              What to Expect
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] font-[family-name:var(--font-display)]">
              After You Contact Us
            </h2>
            <div className="w-16 h-0.5 bg-[#c9a84c] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "We Review Your Case",
                desc: "Within one business day, our team reviews your inquiry and gathers the details we need to understand your situation.",
              },
              {
                step: "2",
                title: "Free Consultation Call",
                desc: "We schedule a complimentary 15-minute phone consultation to discuss your options, timeline, and costs -- no obligation.",
              },
              {
                step: "3",
                title: "Clear Action Plan",
                desc: "You receive a straightforward plan with transparent pricing. If you decide to move forward, we handle the paperwork and court filings.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full border-2 border-[#c9a84c] flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-[#c9a84c]">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-[#0a2540] font-[family-name:var(--font-display)] mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed font-[family-name:var(--font-body)]">
                  {item.desc}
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
