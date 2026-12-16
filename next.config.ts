import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    formats: ['image/webp'],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/services", destination: "/solutions", permanent: true },
      { source: "/services/software-development", destination: "/solutions/software-engineering", permanent: true },
      { source: "/services/ai-development", destination: "/solutions/ai-intelligent-automation", permanent: true },
      { source: "/services/saas-development", destination: "/solutions/saas-cloud-devops", permanent: true },
      { source: "/services/saas-cloud-solutions", destination: "/solutions/saas-cloud-devops", permanent: true },
      { source: "/services/mobile-app-development", destination: "/solutions/web-mobile-experiences", permanent: true },
      { source: "/services/crm-erp-development", destination: "/solutions/crm-erp-business-systems", permanent: true },
      { source: "/services/website-development", destination: "/solutions/web-mobile-experiences", permanent: true },
      { source: "/services/business-automation", destination: "/solutions/ai-intelligent-automation", permanent: true },
      { source: "/services/seo-digital-growth", destination: "/services/seo-services", permanent: true },
      { source: "/services/data-engineering", destination: "/solutions/data-business-intelligence", permanent: true },
      { source: "/solutions/software-product-engineering", destination: "/solutions/software-engineering", permanent: true },
      { source: "/solutions/data-analytics-business-intelligence", destination: "/solutions/data-business-intelligence", permanent: true },
      { source: "/solutions/web-mobile-development", destination: "/solutions/web-mobile-experiences", permanent: true },
      { source: "/solutions/cybersecurity-it-infrastructure", destination: "/solutions/cybersecurity-it-solutions", permanent: true },
      { source: "/solutions/digital-marketing-revenue-growth", destination: "/solutions/digital-growth-marketing", permanent: true },
      { source: "/solutions/communication-cpaas", destination: "/solutions/opv-connect", permanent: true },
      { source: "/products/opv-connect", destination: "/solutions/opv-connect", permanent: true },
      { source: "/solutions/personal-corporate-branding", destination: "/solutions/exclusive-branding", permanent: true },
      { source: "/solutions/personal-corporate-brand-strategy", destination: "/solutions/exclusive-branding", permanent: true },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
