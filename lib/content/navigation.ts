type SolutionDivision =
  | "Technology & Intelligence"
  | "Communication & Connectivity"
  | "Branding & Business Growth";

type SolutionCatalogItem = {
  id: string;
  title: string;
  shortTitle: string;
  division: SolutionDivision;
  href: string;
  description: string;
};

type IndustryCatalogItem = {
  id: string;
  title: string;
  shortTitle: string;
  href: string;
};

type ProductCatalogItem = {
  title: string;
  description: string;
  href: string;
  external: boolean;
};

// SOLUTIONS - ALPHABETICALLY SORTED BY TITLE
export const CORE_SOLUTIONS: SolutionCatalogItem[] = [
  {
    id: "ai-intelligent-automation",
    title: "AI & Intelligent Automation",
    shortTitle: "AI & Intelligent Automation",
    division: "Technology & Intelligence",
    href: "/solutions/ai-intelligent-automation",
    description:
      "Generative AI, autonomous agents, chatbots, voice AI, RAG & automation.",
  },
  {
    id: "crm-erp-business-systems",
    title: "CRM, ERP & Business Systems",
    shortTitle: "CRM & ERP Systems",
    division: "Technology & Intelligence",
    href: "/solutions/crm-erp-business-systems",
    description:
      "Custom CRM, ERP, sales pipelines, HRMS, inventory & business operations.",
  },
  {
    id: "cybersecurity-it-solutions",
    title: "Cybersecurity & IT Infrastructure",
    shortTitle: "Cybersecurity & IT Infrastructure",
    division: "Technology & Intelligence",
    href: "/solutions/cybersecurity-it-solutions",
    description:
      "Application, API & cloud security, IAM, audits & managed IT support.",
  },
  {
    id: "data-business-intelligence",
    title: "Data, Analytics & Business Intelligence",
    shortTitle: "Data & Business Intelligence",
    division: "Technology & Intelligence",
    href: "/solutions/data-business-intelligence",
    description:
      "Data pipelines, BI dashboards, forecasting & AI-powered decision reporting.",
  },
  {
    id: "digital-growth-marketing",
    title: "Digital Marketing & Revenue Growth",
    shortTitle: "Digital Marketing & Growth",
    division: "Branding & Business Growth",
    href: "/solutions/digital-growth-marketing",
    description:
      "SEO, AEO, GEO, Google & Meta performance ads & B2B/B2C lead growth.",
  },
  {
    id: "opv-connect",
    title: "OPV Connect",
    shortTitle: "OPV Connect — CPaaS",
    division: "Communication & Connectivity",
    href: "/solutions/opv-connect",
    description:
      "Omnichannel WhatsApp, SMS, OTP, voice, IVR & email CPaaS platform.",
  },
  {
    id: "exclusive-branding",
    title: "Personal & Corporate Brand Strategy",
    shortTitle: "Personal & Corporate Brand Strategy",
    division: "Branding & Business Growth",
    href: "/solutions/exclusive-branding",
    description:
      "Executive branding, corporate identity, PR, reputation & growth strategy.",
  },
  {
    id: "saas-cloud-devops",
    title: "SaaS, Cloud & DevOps",
    shortTitle: "SaaS, Cloud & DevOps",
    division: "Technology & Intelligence",
    href: "/solutions/saas-cloud-devops",
    description:
      "Multi-tenant SaaS platforms, cloud architecture, CI/CD & DevOps automation.",
  },
  {
    id: "software-engineering",
    title: "Software & Product Engineering",
    shortTitle: "Software & Product Engineering",
    division: "Technology & Intelligence",
    href: "/solutions/software-engineering",
    description:
      "Custom enterprise software, MVPs, APIs, modernization & QA engineering.",
  },
  {
    id: "web-mobile-experiences",
    title: "Web & Mobile Development",
    shortTitle: "Web & Mobile Development",
    division: "Technology & Intelligence",
    href: "/solutions/web-mobile-experiences",
    description:
      "Corporate websites, e-commerce, PWAs, Android & iOS mobile apps.",
  },
];

// INDUSTRIES - ALPHABETICALLY SORTED BY TITLE
export const CORE_INDUSTRIES: IndustryCatalogItem[] = [
  {
    id: "banking-finance",
    title: "Banking & Financial Services",
    shortTitle: "Banking & Finance",
    href: "/industries/banking-finance",
  },
  {
    id: "education",
    title: "Education & E-Learning",
    shortTitle: "Education",
    href: "/industries/education",
  },
  {
    id: "enterprise-corporate",
    title: "Enterprise & Corporate",
    shortTitle: "Enterprise & Corporate",
    href: "/industries/enterprise-corporate",
  },
  {
    id: "healthcare",
    title: "Healthcare & Wellness",
    shortTitle: "Healthcare",
    href: "/industries/healthcare",
  },
  {
    id: "travel-tourism",
    title: "Hospitality, Travel & Tourism",
    shortTitle: "Hospitality & Travel",
    href: "/industries/travel-tourism",
  },
  {
    id: "it-technology",
    title: "IT & Technology",
    shortTitle: "IT & Technology",
    href: "/industries/it-technology",
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    shortTitle: "Logistics",
    href: "/industries/logistics",
  },
  {
    id: "manufacturing",
    title: "Manufacturing & Industrial",
    shortTitle: "Manufacturing",
    href: "/industries/manufacturing",
  },
  {
    id: "real-estate",
    title: "Real Estate & Infrastructure",
    shortTitle: "Real Estate",
    href: "/industries/real-estate",
  },
  {
    id: "retail-ecommerce",
    title: "Retail & E-commerce",
    shortTitle: "Retail & E-commerce",
    href: "/industries/retail-ecommerce",
  },
];

// PRODUCTS - 6 PRODUCTS WITH OPV CONNECT LAST
export const CORE_PRODUCTS: ProductCatalogItem[] = [
  {
    title: "AARNA GrowthOS",
    description: "Real Estate CRM & Business Growth Platform",
    href: "https://www.aarnainfradevelopers.in/",
    external: true,
  },
  {
    title: "Open Plots & Villas",
    description: "AI-Powered Real Estate Discovery Platform",
    href: "https://www.openplotsandvillas.com",
    external: true,
  },
  {
    title: "OPV App",
    description: "Android Real Estate Discovery App on Google Play",
    href: "https://play.google.com/store/apps/details?id=com.openplotsandvillas.opvapp",
    external: true,
  },
  {
    title: "Aarna Infra Developers",
    description: "Real Estate Property Showcase & Location Discovery Portal",
    href: "https://www.aarnainfradevelopers.com/",
    external: true,
  },
  {
    title: "OPV AI Solutions",
    description: "AI Agents, Chatbots & Intelligent Automation",
    href: "/products#opv-ai-solutions",
    external: false,
  },
  {
    title: "OPV Connect — CPaaS",
    description:
      "Multi-Tenant CPaaS: WhatsApp API, Bulk SMS, Smart OTP, Voice IVR & Email",
    href: "/products#opv-connect",
    external: false,
  },
];
