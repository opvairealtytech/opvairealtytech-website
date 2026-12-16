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
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/category/:category", destination: "/insights", permanent: true },
      { source: "/blog/how-ai-is-transforming-modern-businesses", destination: "/insights/ai-business", permanent: true },
      { source: "/blog/ai-business-transformation", destination: "/insights/ai-business", permanent: true },
      { source: "/blog/ai-powered-customer-engagement", destination: "/insights/ai-agents-for-business", permanent: true },
      { source: "/blog/role-of-technology-in-modern-real-estate", destination: "/insights/open-plots-and-villas-property-discovery", permanent: true },
      { source: "/blog/business-automation-guide-for-growing-companies", destination: "/insights/business-automation", permanent: true },
      { source: "/blog/why-custom-software-matters-for-business-growth", destination: "/insights/connected-systems", permanent: true },
      { source: "/blog/building-a-strong-digital-presence", destination: "/insights/digital-foundation", permanent: true },
      { source: "/blog/:slug", destination: "/insights", permanent: true },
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
