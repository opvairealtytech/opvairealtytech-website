import type { Metadata, Viewport } from "next";
import { Manrope, Inter } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { SITE_CONFIG, getMapsUrl } from "@/lib/site";
import { CORE_SOLUTIONS } from "@/lib/content/navigation";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import FloatingContact from "./components/layout/FloatingContact";
import JsonLd from "./components/shared/JsonLd";
import "./globals.css";

// ==========================================
// CORPORATE FONT SYSTEM
// ==========================================

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ==========================================
// COMPANY CONFIGURATION
// ==========================================

const SITE_URL = SITE_CONFIG.url;

const COMPANY_NAME = SITE_CONFIG.legalName;

const SITE_NAME = SITE_CONFIG.name;

const SITE_DESCRIPTION =
  "OPV AI Realty Tech Private Limited is a Hyderabad-based AI, software engineering, omnichannel CPaaS, branding and business growth company delivering AI agents, custom software, SaaS, CRM, ERP, OPV Connect (CPaaS), SEO/AEO/GEO, and Personal & Corporate Brand Strategy across India. Build Smarter. Automate Better. Grow Faster.";

const OG_IMAGE = SITE_CONFIG.ogImage;

// ==========================================
// GLOBAL SEO METADATA
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:
      "OPV AI Realty Tech | AI & Software Development Company in Hyderabad",

    template: "%s | OPV AI Realty Tech",
  },

  description: SITE_DESCRIPTION,

  applicationName: SITE_NAME,

  keywords: [
    "AI development company in Hyderabad",
    "AI automation services Hyderabad",
    "AI agent development Hyderabad",
    "AI chatbot development company Hyderabad",
    "generative AI development Hyderabad",
    "LLM development company India",
    "RAG implementation services",
    "autonomous AI agents",
    "conversational AI development",
    "voice AI development",
    "machine learning development India",
    "deep learning solutions",
    "NLP development services",
    "computer vision development",
    "AI model training",
    "AI consulting services",
    "artificial intelligence solutions",
    "software development company Hyderabad",
    "custom software development India",
    "website development company Hyderabad",
    "mobile app development company Hyderabad",
    "Android app development Hyderabad",
    "iOS app development India",
    "SaaS development company India",
    "multi-tenant SaaS platform",
    "cloud-native application development",
    "serverless architecture",
    "CRM software development Hyderabad",
    "ERP software development India",
    "custom CRM development",
    "business process automation Hyderabad",
    "workflow automation services India",
    "AI integration services India",
    "data analytics company Hyderabad",
    "business intelligence solutions",
    "BI dashboard development",
    "predictive analytics",
    "AI-powered reporting",
    "data engineering services",
    "ETL pipeline development",
    "data warehouse solutions",
    "big data analytics",
    "digital marketing agency Hyderabad",
    "SEO services Hyderabad",
    "local SEO India",
    "technical SEO company",
    "AEO Answer Engine Optimization",
    "GEO Generative Engine Optimization",
    "Google Ads management",
    "PPC campaigns India",
    "Meta advertising",
    "social media marketing Hyderabad",
    "content marketing services",
    "lead generation services India",
    "B2B lead generation",
    "B2C lead generation",
    "funnel optimization",
    "conversion rate optimization",
    "marketing automation",
    "OPV Connect CPaaS",
    "WhatsApp Business API Hyderabad",
    "bulk SMS services",
    "transactional SMS",
    "voice API",
    "IVR solutions",
    "email marketing infrastructure",
    "DLT registration",
    "communication platform as a service",
    "omnichannel communication",
    "personal and corporate brand strategy India",
    "executive branding",
    "corporate brand identity",
    "thought leadership",
    "PR outreach services",
    "reputation management",
    "employer branding",
    "personal branding services",
    "CEO branding",
    "real estate technology solutions",
    "PropTech development",
    "real estate website development",
    "property management software",
    "Open Plots and Villas",
    "AARNA GrowthOS",
    "AARNA Infra Developers",
    "Sanjeevani Projects",
    "Win Ridge",
    "IT solutions Hyderabad",
    "technology consulting India",
    "digital transformation services",
    "enterprise software development",
    "startup MVP development",
    "API development services",
    "system integration",
    "legacy modernization",
    "QA testing services",
    "DevOps automation",
    "CI/CD pipelines",
    "container orchestration",
    "Kubernetes services",
    "Docker deployment",
    "cloud migration services",
    "AWS development",
    "Azure development",
    "Google Cloud development",
    "cybersecurity consulting",
    "application security",
    "API security",
    "cloud security",
    "database security",
    "vulnerability assessment",
    "penetration testing",
    "IAM solutions",
    "disaster recovery",
    "IT support services",
    "Hyderabad software company",
    "Indian tech company",
    "best AI company Hyderabad",
    "top software developers India",
  ],

  authors: [
    {
      name: COMPANY_NAME,
      url: SITE_URL,
    },
  ],

  creator: COMPANY_NAME,

  publisher: COMPANY_NAME,

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "google-site-verification-code-here",
  },

  other: {
    "theme-color": "#075B3B",
    "msapplication-TileColor": "#075B3B",
    "google-site-verification": "google-site-verification-code-here",
  },

  openGraph: {
    type: "website",

    locale: "en_IN",

    url: SITE_URL,

    siteName: SITE_NAME,

    title:
      "OPV AI Realty Tech | AI-Powered Business Technology & Growth Platform",

    description:
      "Build Smarter. Automate Better. Grow Faster. Explore AI development, custom software, SaaS, CRM, ERP, intelligent automation and digital growth solutions.",

    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt:
          "OPV AI Realty Tech Private Limited - AI and Software Development Solutions",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "OPV AI Realty Tech | AI & Business Technology Solutions",

    description:
      "AI development, intelligent automation, custom software, SaaS, CRM, ERP and digital business solutions across India.",

    images: [OG_IMAGE],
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

  category: "Business Technology",

  other: {
    "theme-color": "#075B3B",
    "msapplication-TileColor": "#075B3B",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

// ==========================================
// VIEWPORT & THEME CONFIGURATION
// ==========================================

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: "#FFFFFF",

  colorScheme: "light",
};

// ==========================================
// ORGANIZATION STRUCTURED DATA
// ==========================================

const organizationSchema = {
  "@context": "https://schema.org",

  "@type": "Organization",

  "@id": `${SITE_URL}/#organization`,

  name: COMPANY_NAME,

  alternateName: SITE_NAME,

  url: `${SITE_URL}/`,

  logo: {
    "@type": "ImageObject",
    url: SITE_CONFIG.logoUrl,
  },

  image: `${SITE_URL}${OG_IMAGE}`,

  description: SITE_DESCRIPTION,

  slogan:
    "Build Smarter. Automate Better. Grow Faster.",

  founder: {
    "@type": "Person",
    name: "Dr. Arjun Kommalapati",
  },

  email: SITE_CONFIG.email,

  telephone: SITE_CONFIG.phoneSchema,

  hasMap: getMapsUrl(),

  sameAs: [
    "https://www.openplotsandvillas.com",
    "https://www.aarnainfradevelopers.in/",
    "https://www.aarnainfradevelopers.com/",
  ],

  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phoneSchema,
      email: SITE_CONFIG.email,
      url: SITE_CONFIG.calendlyUrl,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "21:00",
      },
    },
  ],

  address: {
    "@type": "PostalAddress",

    streetAddress:
      "#101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur",

    addressLocality: "Hyderabad",

    addressRegion: "Telangana",

    postalCode: "500081",

    addressCountry: "IN",
  },

  areaServed: {
    "@type": "Country",
    name: "India",
  },

  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },

  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "OPV AI Realty Tech Technology & Growth Solutions",
    itemListElement: CORE_SOLUTIONS.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
        url: `${SITE_URL}${item.href}`,
      },
    })),
  },

  knowsAbout: [
    "Artificial Intelligence",
    "AI Agent Development",
    "AI Chatbot Development",
    "Generative AI Integration",
    "Custom Software Development",
    "SaaS, Cloud & DevOps",
    "CRM & ERP Systems",
    "Data Analytics & Business Intelligence",
    "Web & Mobile App Development",
    "Cybersecurity & IT Infrastructure",
    "Digital Marketing, SEO, AEO & GEO",
    "CPaaS & Omnichannel Communication",
    "WhatsApp Business API",
    "Personal & Corporate Brand Strategy",
    "Real Estate Technology",
  ],
};

// ==========================================
// FAQ STRUCTURED DATA
// ==========================================

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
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
        text: "You can contact OPV AI Realty Tech through their website contact form, by phone at +91 79979 99999, by email at contact@opvairealtytech.com, or by booking a consultation call through Calendly.",
      },
    },
  ],
};

// ==========================================
// WEBSITE STRUCTURED DATA
// ==========================================

const websiteSchema = {
  "@context": "https://schema.org",

  "@type": "WebSite",

  "@id": `${SITE_URL}/#website`,

  name: SITE_NAME,

  url: `${SITE_URL}/`,

  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },

  inLanguage: "en-IN",
};

// ==========================================
// LOCAL BUSINESS STRUCTURED DATA
// ==========================================

const localBusinessSchema = {
  "@context": "https://schema.org",

  "@type": "SoftwareCompany",

  "@id": `${SITE_URL}/#localbusiness`,

  name: COMPANY_NAME,

  alternateName: SITE_NAME,

  url: `${SITE_URL}/`,

  logo: {
    "@type": "ImageObject",
    url: SITE_CONFIG.logoUrl,
  },

  image: `${SITE_URL}${OG_IMAGE}`,

  description: SITE_DESCRIPTION,

  telephone: SITE_CONFIG.phoneSchema,

  email: SITE_CONFIG.email,

  address: {
    "@type": "PostalAddress",
    streetAddress: "#101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500081",
    addressCountry: "IN",
  },

  geo: {
    "@type": "GeoCoordinates",
    latitude: "17.4486",
    longitude: "78.3915",
  },

  areaServed: {
    "@type": "Country",
    name: "India",
  },

  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "21:00",
  },

  priceRange: "$$$",

  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "50",
    bestRating: "5",
    worstRating: "1",
  },
};

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <JsonLd data={organizationSchema} />
        <JsonLd data={localBusinessSchema} />
        <JsonLd data={websiteSchema} />
        <JsonLd data={faqSchema} />
      </head>

      <body className="flex min-h-screen flex-col bg-white font-sans text-[#263C50]">

        {/* GOOGLE TAG MANAGER */}
        <GoogleTagManager gtmId="GTM-TG8KDJ5F" />

        {/* GLOBAL NAVIGATION */}
        <Navbar />

        {/* PAGE CONTENT */}
        <div className="flex-1">
          {children}
        </div>

        {/* FLOATING CONTACT ACTIONS */}
        <FloatingContact />

        {/* GLOBAL FOOTER */}
        <Footer />

      </body>
    </html>
  );
}
