import Button from "../ui/Button";
import { IconCalendar, IconPhone } from "../ui/Icons";

export default function CTABanner() {
  return (
    <section className="bg-[#0a2540] py-20 md:py-24">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-display)]">
          Ready to Start? Your First Consultation is Free.
        </h2>
        <p className="mt-4 text-lg text-white/75 font-[family-name:var(--font-body)] leading-relaxed">
          Speak with a San Antonio probate attorney today. No obligation, no
          pressure — just honest answers about your options.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" href="/contact">
            <span className="inline-flex items-center gap-2"><IconCalendar size={18} /> Schedule Free Consultation</span>
          </Button>
          <Button variant="outline-light" size="lg" href="tel:+12105550123">
            <span className="inline-flex items-center gap-2"><IconPhone size={18} /> Call (210) 555-0123</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
