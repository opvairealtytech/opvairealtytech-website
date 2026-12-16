import type { Metadata } from "next";

// ==========================================
// OPV HOMEPAGE COMPONENTS
// ==========================================

import HeroSection from "./components/home/HeroSection";
import ClientLogosSection from "./components/home/ClientLogosSection";
import AboutSection from "./components/home/AboutSection";
import SolutionsSection from "./components/home/SolutionsSection";
import IndustriesSection from "./components/home/IndustriesSection";
import ProductsSection from "./components/home/ProductsSection";
import ApproachSection from "./components/home/ApproachSection";
import BusinessOutcomes from "./components/home/BusinessOutcomes";
import CaseStudiesSection from "./components/home/CaseStudiesSection";
import ValuedClientsSection from "./components/home/ValuedClientsSection";
import ReviewsSection from "./components/home/ReviewsSection";
import InsightsSection from "./components/home/InsightsSection";
import ContactSection from "./components/home/ContactSection";
import JsonLd from "./components/shared/JsonLd";
import { CORE_PRODUCTS, CORE_SOLUTIONS } from "@/lib/content/navigation";
import { buildWebPageSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";

// ==========================================
// SITE CONFIGURATION
// ==========================================

const SITE_URL = SITE_CONFIG.url;

const SITE_NAME = SITE_CONFIG.name;

const PAGE_TITLE =
  "AI & Software Development Company in Hyderabad | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "Your end-to-end AI, technology, communication and business growth partner in Hyderabad — offering AI automation, custom software engineering, SaaS, cloud, CRM, ERP, OPV Connect CPaaS, cybersecurity, SEO/AEO/GEO, and personal & corporate brand strategy.";

// ==========================================
// HOMEPAGE SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: PAGE_TITLE,

  description: PAGE_DESCRIPTION,

  applicationName: SITE_NAME,

  metadataBase: new URL(SITE_URL),

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,

    title: PAGE_TITLE,

    description:
      "Build smarter, automate better and grow faster with AI automation, software engineering, SaaS platforms, CRM, ERP, OPV Connect CPaaS, cybersecurity, digital growth, and brand strategy.",

    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt:
          "OPV AI Realty Tech - AI Development and Software Solutions in Hyderabad",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "OPV AI Realty Tech | AI & Software Development",

    description:
      "AI agents, intelligent automation, software engineering, SaaS, CRM, ERP, OPV Connect, digital marketing, and brand strategy in Hyderabad, India.",

    images: [SITE_CONFIG.ogImage],
  },

  category: "Business Technology",
};

// ==========================================
// HOMEPAGE
// ==========================================

const homeFaqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_CONFIG.url}/#faq`,
  mainEntity: [
    {
      "@type": "Question",
      name: "What services does OPV AI Realty Tech offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "OPV AI Realty Tech offers AI & Intelligent Automation, Software & Product Engineering, SaaS, Cloud & DevOps, CRM, ERP & Business Systems, Data, Analytics & Business Intelligence, Web & Mobile Development, Cybersecurity & IT Infrastructure, Digital Marketing & Revenue Growth, OPV Connect (CPaaS), and Personal & Corporate Brand Strategy.",
      },
    },
    {
      "@type": "Question",
      name: "Where is OPV AI Realty Tech located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "OPV AI Realty Tech is headquartered in Hyderabad, Telangana, India at #101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur, Hyderabad - 500081.",
      },
    },
    {
      "@type": "Question",
      name: "What is OPV Connect?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "OPV Connect is an AI-powered multi-tenant CPaaS (Communications Platform as a Service) platform that enables businesses to connect, authenticate, and engage customers across WhatsApp, SMS, voice, and email channels.",
      },
    },
    {
      "@type": "Question",
      name: "Does OPV AI Realty Tech serve clients across India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, OPV AI Realty Tech serves clients across India and internationally, providing AI development, software engineering, CPaaS, digital marketing, and branding services to businesses of all sizes.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact OPV AI Realty Tech?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `You can contact OPV AI Realty Tech through our website contact form, by phone at ${SITE_CONFIG.displayPhone}, by email at ${SITE_CONFIG.email}, or by booking a 30-minute consultation call through Calendly.`,
      },
    },
  ],
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageSchema({
      url: `${SITE_CONFIG.url}/`,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      speakableSelectors: ["h1", "h2", "main p"],
    }),
    {
      "@type": "ItemList",
      "@id": `${SITE_CONFIG.url}/#solutions-list`,
      name: "OPV AI Realty Tech Core Solutions & Products",
      itemListElement: [
        ...CORE_SOLUTIONS.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.title,
          url: `${SITE_URL}${item.href}`,
        })),
        ...CORE_PRODUCTS.map((product, index) => ({
          "@type": "ListItem",
          position: CORE_SOLUTIONS.length + index + 1,
          name: product.title,
          url: product.external ? product.href : `${SITE_URL}${product.href}`,
        })),
      ],
    },
    homeFaqSchema,
  ],
};

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={homeSchema} />
      {/* 01 — HERO */}
      <HeroSection />

      {/* 02 — TRUSTED CLIENTS & TECHNOLOGY PARTNERS */}
      <ClientLogosSection />

      {/* 03 — TEN CORE TECHNOLOGY CAPABILITIES */}
      <SolutionsSection />

      {/* 04 — INDUSTRIES WE SERVE */}
      <IndustriesSection />

      {/* 05 — OUR PRODUCTS & PLATFORMS */}
      <ProductsSection />

      {/* 06 — OPV EDGE — FEATURED PROJECTS & CLIENT SUCCESS */}
      <CaseStudiesSection />

      {/* 07 — OUR VALUED CLIENTS (COMPACT CARDS) */}
      <ValuedClientsSection compact />

      {/* 08 — WHY OPV — OUR BUSINESS DIFFERENTIATORS */}
      <BusinessOutcomes />

      {/* 09 — OUR TECHNOLOGY DELIVERY APPROACH */}
      <ApproachSection />

      {/* 10 — ABOUT OPV AI REALTY TECH & LEADERSHIP */}
      <AboutSection />

      {/* 11 — CLIENT TESTIMONIALS & GOOGLE REVIEWS */}
      <ReviewsSection />

      {/* 12 — OPV INSIGHTS */}
      <InsightsSection />

      {/* 13 — CONTACT & BUSINESS ENQUIRIES */}
      <ContactSection />
    </main>
  );
}
