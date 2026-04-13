import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,

  // ──────────────────────────────────────────────────────────────────
  // 301 Redirects — Enable these when deploying to Vercel (remove output: "export").
  // Static export does not support runtime redirects. For static hosting,
  // handle these via vercel.json or your platform's redirect config.
  // ──────────────────────────────────────────────────────────────────
  // async redirects() {
  //   return [
  //     { source: '/services/muniment-of-title.html', destination: '/probate/muniment-of-title/', permanent: true },
  //     { source: '/services/independent-administration.html', destination: '/probate/independent-administration/', permanent: true },
  //     { source: '/services/small-estate-affidavit.html', destination: '/probate/small-estate-affidavit/', permanent: true },
  //     { source: '/services/affidavit-of-heirship.html', destination: '/probate/affidavit-of-heirship/', permanent: true },
  //     { source: '/services/determination-of-heirship.html', destination: '/probate/determination-of-heirship/', permanent: true },
  //     { source: '/services/probate-application-prep.html', destination: '/probate/probate-application/', permanent: true },
  //     { source: '/services/inventory-appraisement.html', destination: '/probate/inventory-appraisement/', permanent: true },
  //     { source: '/services/executor-guidance.html', destination: '/probate/executor-guidance/', permanent: true },
  //     { source: '/services/deed-preparation.html', destination: '/probate/deed-transfers/', permanent: true },
  //     { source: '/services/simple-will.html', destination: '/estate-planning/simple-will/', permanent: true },
  //     { source: '/services/living-trust.html', destination: '/estate-planning/living-trust/', permanent: true },
  //     { source: '/services/powers-of-attorney.html', destination: '/estate-planning/powers-of-attorney/', permanent: true },
  //     { source: '/services/estate-plan-bundle.html', destination: '/estate-planning/estate-plan-bundle/', permanent: true },
  //     { source: '/services/estate-plan-review.html', destination: '/estate-planning/estate-plan-review/', permanent: true },
  //     { source: '/services.html', destination: '/probate/', permanent: true },
  //     { source: '/about.html', destination: '/about/', permanent: true },
  //     { source: '/contact.html', destination: '/contact/', permanent: true },
  //     { source: '/pricing.html', destination: '/pricing/', permanent: true },
  //     { source: '/faq.html', destination: '/faq/', permanent: true },
  //     { source: '/blog/:slug.html', destination: '/blog/:slug/', permanent: true },
  //     { source: '/en-espanol/:path*', destination: '/es/:path*', permanent: true },
  //   ];
  // },
};

export default nextConfig;
