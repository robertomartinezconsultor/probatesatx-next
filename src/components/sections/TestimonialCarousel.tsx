"use client";

import Image from "next/image";
import Button from "../ui/Button";

const reviews = [
  {
    name: "Maria G.",
    location: "North San Antonio",
    service: "Will Probate",
    text: "After losing my mother, I was overwhelmed. The team handled everything — explained every step in plain English, no legal jargon. The flat fee meant no financial surprises. Case closed in 4 months.",
    avatar: "https://randomuser.me/api/portraits/women/67.jpg",
  },
  {
    name: "Roberto V.",
    location: "South Side SA",
    service: "Muniment of Title",
    text: "Hablan español y eso fue muy importante para mi familia. Todo el proceso fue explicado claramente. El precio fue justo y no hubo ninguna sorpresa. Los recomiendo completamente.",
    avatar: "https://randomuser.me/api/portraits/men/68.jpg",
  },
  {
    name: "Linda Thompson",
    location: "Stone Oak",
    service: "Independent Administration",
    text: "We called 3 attorneys — all charged by the hour with no estimate. They quoted us a flat fee upfront. Professional, responsive, and they really know Bexar County Probate Court.",
    avatar: "https://randomuser.me/api/portraits/women/45.jpg",
  },
];

function GoldStar() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#c9a84c">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function GoogleBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 bg-gray-100 text-gray-500 text-xs font-medium px-3 py-1 rounded-full">
      <svg width="14" height="14" viewBox="0 0 24 24">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
      Google Review
    </span>
  );
}

export default function TestimonialCarousel() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-6">
          <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#c9a84c] font-semibold mb-3">
            Client Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] tracking-tight font-[family-name:var(--font-display)] antialiased">
            Real San Antonio Families Trust Us
          </h2>
        </div>

        {/* Rating display */}
        <div className="flex flex-col items-center mb-14">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-5xl font-bold text-[#0a2540] tracking-tight">
              4.9
            </span>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <GoldStar key={i} />
              ))}
            </div>
          </div>
          <p className="text-sm text-gray-500">Based on 47 Google Reviews</p>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="relative bg-white rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.04)] border border-gray-100/80"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-6 text-6xl leading-none text-[#c9a84c]/10 font-serif select-none pointer-events-none">
                &ldquo;
              </span>

              <GoogleBadge />

              {/* Stars */}
              <div className="flex gap-0.5 mt-4 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <GoldStar key={j} />
                ))}
              </div>

              {/* Text */}
              <blockquote className="text-gray-700 text-base leading-relaxed italic font-[family-name:var(--font-body)] mb-6">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              {/* Reviewer */}
              <div className="flex items-center gap-3">
                <Image
                  src={review.avatar}
                  alt={review.name}
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-[#c9a84c] object-cover"
                />
                <div>
                  <p className="font-semibold text-[#0a2540] text-sm">
                    {review.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {review.location} &middot; {review.service}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="md"
            href="https://www.google.com/maps/place/ProbatesATX"
          >
            Read More Reviews on Google
          </Button>
        </div>
      </div>
    </section>
  );
}
