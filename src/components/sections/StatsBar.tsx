"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IconFamily, IconStarFilled, IconCertificate, IconCheckCircle } from "../ui/Icons";

const stats = [
  { value: 500, suffix: "+", label: "Families Served", href: "/about", external: false, icon: IconFamily },
  { value: 4.9, suffix: "", label: "Google Rating", decimals: 1, href: "https://g.page/probatesatx", external: true, icon: IconStarFilled },
  { value: 15, suffix: "+", label: "Years Experience", href: "/about", external: false, icon: IconCertificate },
  { value: 98, suffix: "%", label: "Client Satisfaction", href: "#reviews", external: false, icon: IconCheckCircle },
];

function useCountUp(end: number, decimals = 0, trigger: boolean) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const duration = 1500;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * end);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }, [trigger, end]);

  return decimals > 0 ? current.toFixed(decimals) : Math.floor(current).toString();
}

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-[#0a2540] py-16">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <Stat key={s.label} stat={s} visible={visible} />
        ))}
      </div>
      <div className="text-center mt-10">
        <a
          href="https://g.page/probatesatx"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[#c9a84c] hover:text-[#dbb85c] text-sm font-semibold tracking-wide transition-colors duration-200 font-[family-name:var(--font-body)]"
        >
          See What Our Clients Say
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>
  );
}

function Stat({
  stat,
  visible,
}: {
  stat: (typeof stats)[number];
  visible: boolean;
}) {
  const display = useCountUp(stat.value, stat.decimals || 0, visible);

  const StatIcon = stat.icon;

  const inner = (
    <>
      <StatIcon size={20} className="mx-auto mb-2 text-[#c9a84c]/60" />
      <div className="text-3xl md:text-4xl font-bold text-[#c9a84c] font-[family-name:var(--font-display)]">
        {display}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm text-white/75 uppercase tracking-wider font-[family-name:var(--font-body)]">
        {stat.label}
      </div>
    </>
  );

  const className =
    "block hover:scale-[1.02] hover:text-[#dbb85c] transition-transform duration-200 cursor-pointer";

  if (stat.external) {
    return (
      <a
        href={stat.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={stat.href} className={className}>
      {inner}
    </Link>
  );
}
