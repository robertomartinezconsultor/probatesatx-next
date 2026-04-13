import type { Metadata } from "next";
import Link from "next/link";
import { getAllServices } from "@/lib/content";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "All Services | Probate & Estate Planning",
  description:
    "Complete list of probate and estate planning services in San Antonio. Flat-fee pricing. Muniment of Title, Independent Administration, Small Estate Affidavit, Wills, Trusts, and more.",
};

export default function ServicesPage() {
  const allServices = getAllServices();
  const probateServices = allServices.filter((s) => s.silo === "probate");
  const estateServices = allServices.filter((s) => s.silo === "estate-planning");

  return (
    <>
      <SchemaMarkup
        type="breadcrumb"
        data={{
          items: [
            { name: "Home", url: "https://probatesatx.com/" },
            { name: "Services", url: "https://probatesatx.com/services/" },
          ],
        }}
      />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-4">
            Our Services
          </span>
          <h1 className="text-white tracking-tight mb-6">
            Probate & Estate Planning Services
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            We offer a full range of probate and estate planning services, all at
            transparent flat-fee pricing. No hourly billing. No surprises.
          </p>
        </div>
      </section>

      {/* Probate Services */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Probate
            </span>
            <h2 className="tracking-tight mb-4">Probate Services</h2>
            <p className="text-text-secondary max-w-xl">
              We handle every step of the probate process in Bexar County — from
              filing to final distribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {probateServices.map((service) => (
              <Link
                key={service.slug}
                href={`/probate/${service.slug}/`}
                className="group block p-6 bg-surface rounded-2xl border border-transparent hover:border-gold/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-semibold tracking-tight group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  {service.price && (
                    <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">
                      {service.price}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gold mt-4 group-hover:gap-2.5 transition-all">
                  Learn more
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Estate Planning Services */}
      <section className="py-24 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-14">
            <span className="inline-block text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Estate Planning
            </span>
            <h2 className="tracking-tight mb-4">Estate Planning Services</h2>
            <p className="text-text-secondary max-w-xl">
              Protect your family before it is too late. Comprehensive estate
              planning at flat-fee pricing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {estateServices.map((service) => (
              <Link
                key={service.slug}
                href={`/estate-planning/${service.slug}/`}
                className="group block p-6 bg-white rounded-2xl border border-transparent hover:border-gold/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-base font-semibold tracking-tight group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  {service.price && (
                    <span className="text-xs font-semibold text-gold bg-gold/10 px-2.5 py-1 rounded-full whitespace-nowrap ml-3">
                      {service.price}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
                  {service.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gold mt-4 group-hover:gap-2.5 transition-all">
                  Learn more
                  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTABanner />
    </>
  );
}
