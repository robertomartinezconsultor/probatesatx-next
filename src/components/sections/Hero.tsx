"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";

/* ══════════════════════════════════════════════
   APPLE-STYLE GRADIENT MESH HERO
   Inspired by: Apple Music, iOS 18 wallpapers,
   Apple Events pages, Apple TV+ landing
   Canvas-based animated gradient orbs with
   mouse parallax interaction
   ══════════════════════════════════════════════ */

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  opacity: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const orbsRef = useRef<Orb[]>([]);
  const rafRef = useRef<number>(0);

  const initOrbs = useCallback((w: number, h: number): Orb[] => {
    return [
      // Large gold orb — center-left
      { x: w * 0.3, y: h * 0.4, vx: 0.15, vy: 0.08, radius: w * 0.35, color: "201,168,76", opacity: 0.08 },
      // Navy deep orb — top-right
      { x: w * 0.7, y: h * 0.2, vx: -0.1, vy: 0.12, radius: w * 0.4, color: "17,49,78", opacity: 0.15 },
      // Gold accent — bottom
      { x: w * 0.5, y: h * 0.8, vx: 0.08, vy: -0.06, radius: w * 0.3, color: "219,192,106", opacity: 0.06 },
      // Deep navy — center
      { x: w * 0.6, y: h * 0.5, vx: -0.12, vy: -0.1, radius: w * 0.45, color: "10,37,64", opacity: 0.12 },
      // Small bright gold — accent
      { x: w * 0.2, y: h * 0.7, vx: 0.2, vy: 0.15, radius: w * 0.2, color: "201,168,76", opacity: 0.05 },
      // Subtle warm — top-left
      { x: w * 0.15, y: h * 0.15, vx: 0.05, vy: 0.1, radius: w * 0.25, color: "160,131,53", opacity: 0.04 },
    ];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      orbsRef.current = initOrbs(rect.width, rect.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const handleMouse = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      };
    };
    window.addEventListener("mousemove", handleMouse, { passive: true });

    let time = 0;
    const animate = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      // Deep navy base
      ctx.fillStyle = "#06192e";
      ctx.fillRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      time += 0.003;

      orbsRef.current.forEach((orb, i) => {
        // Organic movement: sine waves + mouse parallax
        const parallaxStrength = (i % 2 === 0 ? 1 : -1) * 20;
        const ox = orb.x + Math.sin(time + i * 1.7) * 40 + (mx - 0.5) * parallaxStrength;
        const oy = orb.y + Math.cos(time + i * 2.3) * 30 + (my - 0.5) * parallaxStrength;

        // Soft radial gradient
        const gradient = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        gradient.addColorStop(0, `rgba(${orb.color}, ${orb.opacity * 1.5})`);
        gradient.addColorStop(0.4, `rgba(${orb.color}, ${orb.opacity * 0.8})`);
        gradient.addColorStop(1, `rgba(${orb.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      });

      // Subtle noise grain overlay (Apple-style texture)
      ctx.globalAlpha = 0.015;
      for (let i = 0; i < 800; i++) {
        const nx = Math.random() * w;
        const ny = Math.random() * h;
        const brightness = Math.random() > 0.5 ? 255 : 0;
        ctx.fillStyle = `rgb(${brightness},${brightness},${brightness})`;
        ctx.fillRect(nx, ny, 1.5, 1.5);
      }
      ctx.globalAlpha = 1;

      // Bottom fade to match next section
      const bottomGrad = ctx.createLinearGradient(0, h - 120, 0, h);
      bottomGrad.addColorStop(0, "rgba(6,25,46,0)");
      bottomGrad.addColorStop(1, "rgba(6,25,46,1)");
      ctx.fillStyle = bottomGrad;
      ctx.fillRect(0, h - 120, w, 120);

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, [initOrbs]);

  return (
    <section className="relative min-h-[100dvh] -mt-[66px] flex items-center justify-center overflow-hidden bg-[#06192e]">
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center pt-[66px]">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-1.5 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-[#c9a84c] animate-pulse" />
          <span className="text-[12px] font-medium text-white/70 tracking-wide">
            Free Consultations Available This Week
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.05] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-display)" }}>
          <span className="text-white">Simple Probate</span>
          <br />
          <span className="text-white">in </span>
          <span className="gold-gradient-text">San Antonio.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-white/50 max-w-lg mx-auto leading-relaxed mb-10 font-light">
          Losing a loved one is hard enough. We handle the legal process — flat-fee,
          no surprises — so you can focus on your family.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/contact"
            className="bg-[#c9a84c] hover:bg-[#dbc06a] text-[#0a2540] text-sm font-semibold rounded-full px-8 py-3.5 transition-all duration-200 active:scale-[0.97] shadow-lg shadow-[#c9a84c]/20 w-full sm:w-auto text-center"
          >
            Free Consultation
          </Link>
          <a
            href="tel:+12105550123"
            className="bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 text-white text-sm font-medium rounded-full px-8 py-3.5 transition-all duration-200 active:scale-[0.97] w-full sm:w-auto text-center"
          >
            Call (210) 555-0123
          </a>
        </div>

        {/* Trust line — Bloomberg style: inline text, not badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[12px] text-white/25 tracking-wide">
          <span>Flat-Fee Pricing</span>
          <span className="text-[#c9a84c]/40">·</span>
          <span>Bilingual Service</span>
          <span className="text-[#c9a84c]/40">·</span>
          <span>500+ Families</span>
          <span className="text-[#c9a84c]/40">·</span>
          <span>State Bar of Texas</span>
          <span className="text-[#c9a84c]/40">·</span>
          <span>Bexar County</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-[1px] h-8 bg-gradient-to-b from-transparent to-white/20" />
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="1.5" className="opacity-20 animate-bounce">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
