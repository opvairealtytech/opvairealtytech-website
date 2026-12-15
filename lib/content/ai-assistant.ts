import { insights } from "@/lib/content/articles";
import { blogArticles } from "@/lib/content/blog";
import { CLIENT_PARTNERS } from "@/lib/content/clients";
import {
  CORE_INDUSTRIES,
  CORE_PRODUCTS,
  CORE_SOLUTIONS,
} from "@/lib/content/navigation";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";

export type AssistantActionLink = {
  label: string;
  href: string;
  external?: boolean;
};

type AssistantResponse = {
  title: string;
  badge: string;
  summary: string;
  highlights?: string[];
  links: AssistantActionLink[];
  followUps: string[];
  outOfScope?: boolean;
};

export const AI_QUICK_PROMPTS = [
  "What does OPV AI do?",
  "Tell me about OPV Connect",
  "AI & Automation solutions",
  "Personal & Corporate Brand Strategy",
  "What products do you offer?",
  "How can I contact OPV?",
] as const;

type TopicEntry = {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  phrases: string[];
  coreKeywords?: string[];
  keywords: string[];
  contextKeywords?: string[];
  links: AssistantActionLink[];
  followUps: string[];
};

const STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "are",
  "about",
  "can",
  "do",
  "does",
  "for",
  "from",
  "give",
  "have",
  "help",
  "how",
  "i",
  "in",
  "is",
  "it",
  "me",
  "more",
  "my",
  "of",
  "on",
  "or",
  "our",
  "please",
  "show",
  "tell",
  "that",
  "the",
  "their",
  "this",
  "to",
  "us",
  "want",
  "what",
  "when",
  "where",
  "which",
  "who",
  "with",
  "you",
  "your",
]);

const GREETING_PATTERNS = [
  /^(?:hi|hello|hey|namaste|good\s+(?:morning|afternoon|evening)|greetings)[!.\s]*$/i,
];

const OFF_TOPIC_PATTERNS = [
  /\b(?:weather|temperature|forecast|rain|climate)\b/i,
  /\b(?:cricket|football|soccer|ipl|fifa|nba|tennis|olympics|match\s+score)\b/i,
  /\b(?:movie|film|song|lyrics|netflix|actor|actress|celebrity|trailer)\b/i,
  /\b(?:recipe|cook|cooking|biryani|pizza|cake|ingredients|restaurant)\b/i,
  /\b(?:joke|riddle|poem|story|roast|meme|horoscope|zodiac)\b/i,
  /\b(?:president|prime\s+minister|election|politics|parliament|minister)\b/i,
  /\b(?:ceo\s+of|founder\s+of|who\s+is)\b/i,
  /\b(?:capital\s+of|population\s+of|who\s+invented|history\s+of|world\s+war)\b/i,
  /\b(?:bitcoin|crypto\s+price|stock\s+price|nifty|sensex|forex)\b/i,
  /\b(?:headache|fever|medicine|tablet|symptoms|diet\s+plan|workout)\b/i,
  /\b(?:iphone|samsung|playstation|xbox)\b/i,
  /\b(?:write|generate|solve|debug|fix)\s+(?:a\s+|me\s+|this\s+)?(?:python|java|c\+\+|javascript|sql|leet ?code|homework|assignment|essay|letter)\b/i,
  /\b(?:translate|meaning\s+of\s+life|math\s+problem|integral|derivative|algebra)\b/i,
];

const OPV_WHATSAPP_URL = getWhatsAppUrl(
  "Hello OPV AI Realty Tech, I was using the AI Assistant on your website and would like to speak with your team."
);

const OUT_OF_SCOPE_RESPONSE: AssistantResponse = {
  title: "Website Scope Notice",
  badge: "OPV Website Only",
  summary:
    "I am dedicated strictly to OPV AI Realty Tech Private Limited and cannot answer questions outside this website.",
  highlights: [
    "Ask about our 10 technology solutions, OPV Connect (CPaaS), or Personal & Corporate Brand Strategy.",
    "Explore our 11 supported industries, platforms (Open Plots & Villas, AARNA GrowthOS), blog articles, or contact details.",
  ],
  links: [
    { label: "Explore All Solutions", href: "/solutions" },
    { label: "View Products", href: "/products" },
    { label: "Contact OPV Team", href: "/contact" },
  ],
  followUps: [
    "What does OPV AI do?",
    "Tell me about OPV Connect",
    "What products do you offer?",
  ],
  outOfScope: true,
};

const GREETING_RESPONSE: AssistantResponse = {
  title: "Welcome to OPV AI Realty Tech",
  badge: "OPV AI Assistant",
  summary: `${SITE_CONFIG.legalName} helps organizations build smarter software, automate workflows with AI, launch SaaS & CRM platforms, communicate through OPV Connect, and scale brand visibility.`,
  highlights: [
    `${CORE_SOLUTIONS.length} specialized technology & growth verticals across ${CORE_INDUSTRIES.length} industries`,
    `Headquartered in ${SITE_CONFIG.location}`,
  ],
  links: [
    { label: "Explore Solutions", href: "/solutions" },
    { label: "Our Products", href: "/products" },
    { label: "Start a Project", href: "/contact" },
  ],
  followUps: [
    "AI & Automation solutions",
    "Tell me about OPV Connect",
    "Personal & Corporate Brand Strategy",
  ],
};

const TOPIC_ENTRIES: TopicEntry[] = [
  {
    id: "about-company",
    badge: "Company Overview",
    title: "About OPV AI Realty Tech",
    summary: `${SITE_CONFIG.legalName} (${SITE_CONFIG.tagline}) is an AI-powered business technology and growth company based in Madhapur, Hyderabad.`,
    highlights: [
      `${CORE_SOLUTIONS.length} specialized verticals across 3 strategic divisions: Technology & Intelligence (01–07), Communication & Connectivity (09), and Branding & Business Growth (08 & 10).`,
      `Serves ${CORE_INDUSTRIES.length} core sectors including Real Estate, Retail, Healthcare, Education, Banking & Finance, Logistics, Manufacturing, Hospitality, Travel & Tourism, Startups, and Enterprises.`,
    ],
    phrases: [
      "about opv",
      "what does opv",
      "what do you do",
      "who are you",
      "company overview",
      "company name",
      "opv ai realty tech",
    ],
    keywords: ["mission", "vision", "overview", "hyderabad"],
    contextKeywords: ["opv", "about", "company", "capabilities", "services", "solutions"],
    links: [
      { label: "About OPV", href: "/about" },
      { label: "All 10 Solutions", href: "/solutions" },
      { label: "Case Studies", href: "/case-studies" },
    ],
    followUps: [
      "How does OPV deliver projects?",
      "What products do you offer?",
      "Which industries do you serve?",
    ],
  },
  {
    id: "approach",
    badge: "Delivery Methodology",
    title: "8-Stage Technology Delivery Approach",
    summary:
      "We follow a structured 8-stage methodology turning business requirements into scalable, connected digital platforms.",
    highlights: [
      "01 Discover & 02 Strategise: Business requirements and practical technology roadmap.",
      "03 Design & 04 Develop: UI/UX architecture and full-cycle software engineering.",
      "05 Integrate & 06 Automate: API connectivity, AI workflows, and intelligent operations.",
      "07 Optimise & 08 Grow: Continuous performance tuning, reliability, and scaling.",
    ],
    phrases: [
      "how do you work",
      "how does opv deliver",
      "deliver projects",
      "delivery approach",
      "our approach",
      "development process",
      "project lifecycle",
    ],
    keywords: [
      "approach",
      "deliver",
      "delivery",
      "process",
      "methodology",
      "workflow",
      "stages",
      "roadmap",
      "deliverables",
    ],
    links: [
      { label: "Explore Our Approach", href: "/approach" },
      { label: "Start a Project", href: "/contact" },
    ],
    followUps: [
      "How can I contact OPV?",
      "AI & Automation solutions",
      "Software engineering services",
    ],
  },
  {
    id: "opv-connect",
    badge: "Omnichannel CPaaS",
    title: "OPV Connect — One Platform. Every Channel.",
    summary:
      "OPV Connect is our secure, scalable omnichannel communication and CPaaS platform for authenticating, notifying, and engaging customers.",
    highlights: [
      "WhatsApp Business API integration, promotional & interactive campaigns, and Smart WhatsApp/Mobile OTP fallback.",
      "Bulk & Transactional SMS gateway with DLT and WhatsApp onboarding assistance.",
      "Email API infrastructure, Voice API / IVR cloud telephony, multi-tenant agency solutions, webhooks, SDKs, and delivery analytics.",
    ],
    phrases: [
      "opv connect",
      "whatsapp business api",
      "smart otp",
      "bulk sms",
      "dlt onboarding",
    ],
    coreKeywords: ["connect", "cpaas", "whatsapp", "otp", "dlt", "ivr"],
    keywords: [
      "sms",
      "voice",
      "webhook",
      "webhooks",
      "messaging",
      "gateway",
      "telephony",
      "reseller",
    ],
    links: [
      { label: "Explore OPV Connect — CPaaS", href: "/solutions/opv-connect" },
      { label: "OPV Connect CPaaS Insight", href: "/insights/opv-connect-omnichannel-cpaas" },
      { label: "Request CPaaS Demo", href: "/contact" },
    ],
    followUps: [
      "What products do you offer?",
      "AI & Automation solutions",
      "How can I contact OPV?",
    ],
  },
  {
    id: "brand-strategy",
    badge: "Service 10 • Branding",
    title: "Personal & Corporate Brand Strategy",
    summary:
      "Build Authority. Strengthen Reputation. Shape Influence. Strategic branding for leaders, professionals, and organizations.",
    highlights: [
      "10 capabilities: Executive & Leadership Branding, Personal Branding (Doctors, Legal, Finance, Authors, Creators), Corporate Identity, Thought Leadership, PR & Media Positioning, Reputation Management & Employer Branding.",
      "7-stage strategic framework: Discover -> Strategize -> Build -> Communicate -> Amplify -> Protect -> Evolve.",
      "Backed by OPV AI technology, web/app engineering, CRM, OPV Connect, and AI reputation intelligence.",
    ],
    phrases: [
      "personal and corporate brand strategy",
      "exclusive branding",
      "brand strategy",
      "reputation management",
      "executive branding",
    ],
    coreKeywords: ["branding", "brand"],
    keywords: [
      "reputation",
      "authority",
      "executive",
      "linkedin",
      "employer",
    ],
    contextKeywords: ["influence", "pr", "media", "leadership", "logo"],
    links: [
      { label: "Explore Brand Strategy", href: "/solutions/exclusive-branding" },
      { label: "Book 30-Min Consultation", href: SITE_CONFIG.calendlyUrl, external: true },
      { label: "Contact Us", href: "/contact" },
    ],
    followUps: [
      "Tell me about SEO, AEO & GEO",
      "Digital growth & marketing",
      "How can I contact OPV?",
    ],
  },
  {
    id: "ai-automation",
    badge: "AI & Automation",
    title: "AI & Intelligent Automation Solutions",
    summary:
      "Custom AI agents, website and WhatsApp chatbots, voice assistants, and intelligent workflow automation engineered for business operations.",
    highlights: [
      "AI chatbots & voice assistants for customer support, qualification, and escalation workflows.",
      "Automated document workflows, knowledge search, and CRM/ERP system orchestration.",
      "Human-in-the-loop oversight with measurable operational ROI.",
    ],
    phrases: [
      "ai automation",
      "ai agent",
      "ai agents",
      "ai chatbot",
      "voice assistant",
      "intelligent automation",
    ],
    keywords: [
      "ai",
      "artificial",
      "intelligence",
      "agent",
      "agents",
      "chatbot",
      "chatbots",
      "automation",
      "automate",
      "bot",
      "bots",
      "generative",
      "assistant",
      "assistants",
    ],
    links: [
      { label: "AI & Automation Page", href: "/solutions/ai-intelligent-automation" },
      { label: "Read AI Blog Articles", href: "/blog/category/artificial-intelligence" },
      { label: "Start AI Project", href: "/contact" },
    ],
    followUps: [
      "AI solutions for Real Estate",
      "Tell me about OPV Connect",
      "How does OPV deliver projects?",
    ],
  },
  {
    id: "products",
    badge: "4 Product Verticals",
    title: "OPV Products & Digital Platforms",
    summary:
      "Explore OPV AI Realty Tech's four product verticals spanning real estate discovery, CRM growth, custom AI agents, and omnichannel CPaaS.",
    highlights: [
      "Open Plots & Villas — Live AI-powered real estate discovery portal (openplotsandvillas.com).",
      "AARNA GrowthOS — Live real estate CRM & business growth platform (aarnainfradevelopers.in).",
      "OPV AI Solutions — Custom AI sales agents, conversational chatbots, and intelligent automation.",
      "OPV Connect — Multi-tenant WhatsApp, SMS, Smart OTP, Voice & Email CPaaS infrastructure.",
    ],
    phrases: [
      "your products",
      "what products",
      "open plots and villas",
      "open plots",
      "aarna growthos",
      "aarna growth os",
      "opv ai solutions",
    ],
    coreKeywords: ["aarna", "growthos"],
    keywords: ["product", "products", "plots", "villas"],
    contextKeywords: ["platform", "platforms"],
    links: [
      { label: "All Products", href: "/products" },
      { label: "Open Plots & Villas", href: CORE_PRODUCTS[0].href, external: true },
      { label: "AARNA GrowthOS", href: CORE_PRODUCTS[1].href, external: true },
      { label: CORE_PRODUCTS[3].title, href: CORE_PRODUCTS[3].href },
    ],
    followUps: [
      "Tell me about OPV Connect",
      "Real Estate technology solutions",
      "View Case Studies",
    ],
  },
  {
    id: "software-web-mobile",
    badge: "Software & Web/Mobile Engineering",
    title: "Software Engineering & Web/Mobile Development",
    summary:
      "Dedicated custom enterprise software, MVPs, APIs & legacy modernization — paired seamlessly with dedicated corporate websites, PWAs, and Android/iOS mobile apps.",
    highlights: [
      "Software & Product Engineering: Custom enterprise software, startup MVPs, APIs, modernization, and QA.",
      "Web & Mobile Development: Corporate & e-commerce sites, dynamic web apps, PWAs, Android & iOS mobile apps, and UI/UX.",
    ],
    phrases: [
      "custom software",
      "software engineering",
      "website development",
      "mobile app",
      "web and mobile",
      "app development",
    ],
    keywords: [
      "software",
      "engineering",
      "website",
      "websites",
      "mobile",
      "application",
      "applications",
      "development",
    ],
    contextKeywords: ["web", "app", "apps", "android", "ios", "api", "apis"],
    links: [
      { label: "Software & Product Engineering", href: "/solutions/software-engineering" },
      { label: "Web & Mobile Development", href: "/solutions/web-mobile-experiences" },
    ],
    followUps: [
      "SaaS, Cloud & DevOps solutions",
      "CRM & ERP systems",
      "How does OPV deliver projects?",
    ],
  },
  {
    id: "saas-cloud-devops",
    badge: "Cloud Architecture",
    title: "SaaS, Cloud & DevOps Solutions",
    summary:
      "Launch multi-tenant subscription SaaS products supported by resilient cloud infrastructure, automated CI/CD, and DevOps operations.",
    highlights: [
      "MVP to production multi-user SaaS architecture and tenant isolation.",
      "Cloud infrastructure setup, containerization, automated deployments, and monitoring.",
      "Designed for high availability, performance optimization, and cost control.",
    ],
    phrases: [
      "saas development",
      "cloud and devops",
      "multi-tenant saas",
    ],
    keywords: [
      "saas",
      "cloud",
      "devops",
      "subscription",
      "multi-tenant",
      "infrastructure",
      "deployment",
      "hosting",
    ],
    links: [
      { label: "SaaS, Cloud & DevOps", href: "/solutions/saas-cloud-devops" },
      { label: "Discuss Architecture", href: "/contact" },
    ],
    followUps: [
      "Data, Analytics & Business Intelligence",
      "Cybersecurity & IT Infrastructure",
      "How does OPV deliver projects?",
    ],
  },
  {
    id: "crm-erp-data-cyber",
    badge: "Enterprise Systems & Security",
    title: "CRM, ERP, Data BI & Cybersecurity",
    summary:
      "Connected operational systems bringing customer pipelines, ERP workflows, KPI intelligence, and application security together.",
    highlights: [
      "CRM & ERP: Lead tracking, sales pipelines, channel partners, and unified operational tools.",
      "Data & BI: Executive dashboards, unified data integration, and actionable reporting.",
      "Cybersecurity & IT: Security reviews, access controls, data protection, and dependable IT resilience.",
    ],
    phrases: [
      "crm and erp",
      "business intelligence",
      "data analytics",
      "cybersecurity",
      "it solutions",
    ],
    coreKeywords: ["crm", "erp", "cybersecurity"],
    keywords: ["pipeline", "dashboard", "dashboards", "analytics", "reporting", "bi", "cyber"],
    contextKeywords: ["data", "security", "it"],
    links: [
      { label: "CRM, ERP & Systems", href: "/solutions/crm-erp-business-systems" },
      { label: "Data & BI", href: "/solutions/data-business-intelligence" },
      { label: "Cybersecurity & IT Infrastructure", href: "/solutions/cybersecurity-it-solutions" },
    ],
    followUps: [
      "AI & Automation solutions",
      "Which industries do you serve?",
      "How can I contact OPV?",
    ],
  },
  {
    id: "digital-growth-seo",
    badge: "Search & Growth",
    title: "Digital Growth, SEO, AEO & GEO",
    summary:
      "Grow visibility across traditional Google search (SEO), answer engines (AEO), generative AI platforms (GEO), and digital campaigns.",
    highlights: [
      "Technical SEO, structured data/JSON-LD, local Hyderabad/India SEO, and semantic architecture.",
      "AEO & GEO strategies to improve citation readiness in ChatGPT, Gemini, and Perplexity.",
      "Integrated conversion tracking and digital marketing execution.",
    ],
    phrases: [
      "seo aeo geo",
      "digital marketing",
      "digital growth",
      "seo services",
      "answer engine",
      "generative engine",
    ],
    coreKeywords: ["seo", "aeo", "geo"],
    keywords: ["marketing", "ranking", "campaigns"],
    contextKeywords: ["growth", "search", "google", "visibility", "leads"],
    links: [
      { label: "Digital Marketing & Growth", href: "/solutions/digital-growth-marketing" },
      { label: "SEO Services", href: "/services/seo-services" },
      { label: "Read SEO Insights", href: "/insights/seo-aeo-geo" },
    ],
    followUps: [
      "Personal & Corporate Brand Strategy",
      "Tell me about OPV Connect",
      "How can I contact OPV?",
    ],
  },
  {
    id: "industries",
    badge: "11 Supported Sectors",
    title: "Industries OPV AI Realty Tech Serves",
    summary:
      "We tailor software, AI automation, CRM, and digital growth systems across 11 industry verticals.",
    highlights: [
      "Real Estate & Infrastructure, Retail & E-commerce, Healthcare & Wellness, Education & E-Learning, and Banking & Finance.",
      "Logistics, Manufacturing, Hospitality, Travel & Tourism, Startups & SMEs, Enterprise & Corporate, and IT & Technology.",
    ],
    phrases: [
      "which industries",
      "industries served",
      "real estate",
      "real estate technology",
      "proptech",
    ],
    coreKeywords: ["proptech"],
    keywords: [
      "industry",
      "industries",
      "sector",
      "sectors",
      "property",
      "retail",
      "ecommerce",
      "healthcare",
      "hospital",
      "education",
      "lms",
      "banking",
      "finance",
      "fintech",
      "logistics",
      "manufacturing",
      "hospitality",
      "hotel",
      "hotels",
      "travel",
      "tourism",
    ],
    contextKeywords: ["enterprise", "corporate"],
    links: [
      { label: "All 10 Industries", href: "/industries" },
      { label: "Real Estate Tech", href: "/industries/real-estate" },
      { label: "Healthcare Tech", href: "/industries/healthcare" },
    ],
    followUps: [
      "What products do you offer?",
      "AI & Automation solutions",
      "View Case Studies",
    ],
  },
  {
    id: "blog-insights-cases",
    badge: "Knowledge Hub",
    title: "OPV Blog, Insights & Case Studies",
    summary:
      "Explore practical articles, dedicated category hubs, strategic technology perspectives, and featured platform case studies.",
    highlights: [
      `${blogArticles.length} blog articles organized across dedicated SEO category routes (/blog/category/*).`,
      `${insights.length} strategic insight guides covering AI Agents, Scalable SaaS, SEO/AEO/GEO, CRM, Cloud BI, and Cybersecurity.`,
      "Case studies showcasing Open Plots & Villas, AARNA GrowthOS, OPV AI Solutions, and OPV Connect.",
    ],
    phrases: [
      "blog articles",
      "case studies",
      "tech insights",
      "knowledge hub",
    ],
    keywords: [
      "blog",
      "article",
      "articles",
      "insight",
      "insights",
    ],
    contextKeywords: [
      "case",
      "study",
      "studies",
      "portfolio",
      "projects",
      "read",
    ],
    links: [
      { label: "Explore Blog", href: "/blog" },
      { label: "Technology Insights", href: "/insights" },
      { label: "Case Studies", href: "/case-studies" },
    ],
    followUps: [
      "What does OPV AI do?",
      "What products do you offer?",
      "How can I contact OPV?",
    ],
  },
  {
    id: "contact-pricing",
    badge: "Contact & Consultation",
    title: "Contact OPV AI Realty Tech",
    summary: `Connect directly with ${SITE_CONFIG.legalName} in ${SITE_CONFIG.location} to discuss scope, timelines, and project proposals.`,
    highlights: [
      `Phone: ${SITE_CONFIG.displayPhones}`,
      `Email: ${SITE_CONFIG.email}`,
      `Calendly: ${SITE_CONFIG.consultationSlotLabel} (${SITE_CONFIG.consultationHours})`,
      `Office: ${SITE_CONFIG.address}`,
      "Budgets are scoped per project requirements (contact form supports custom enterprise and SME project briefs).",
    ],
    phrases: [
      "how can i contact",
      "phone number",
      "office address",
      "get a quote",
      "how much does it cost",
      "request demo",
      "BOOK A CALL",
      "schedule a meeting",
      "book consultation",
    ],
    keywords: [
      "contact",
      "calendly",
      "schedule",
      "meeting",
      "appointment",
      "booking",
      "timing",
      "hours",
      "pricing",
      "quote",
      "address",
      "office",
      "madhapur",
      "consultation",
    ],
    contextKeywords: [
      "price",
      "cost",
      "budget",
      "call",
      "phone",
      "email",
      "location",
      "demo",
      "hire",
      "consult",
      "slot",
      "time",
    ],
    links: [
      { label: "Book 30-Min Call (Calendly)", href: SITE_CONFIG.calendlyUrl, external: true },
      { label: "Open Contact Page", href: "/contact" },
      { label: "WhatsApp Team", href: OPV_WHATSAPP_URL, external: true },
      { label: `Call ${SITE_CONFIG.displayPhone}`, href: SITE_CONFIG.phoneHref },
    ],
    followUps: [
      "What does OPV AI do?",
      "How does OPV deliver projects?",
      "Tell me about OPV Connect",
    ],
  },
  {
    id: "clients-reviews",
    badge: "Trusted Partnerships",
    title: "Valued Clients & Google Reviews",
    summary: `OPV AI Realty Tech partners with businesses across real estate, PropTech, and infrastructure — including ${CLIENT_PARTNERS.map((c) => c.name).join(", ")}.`,
    highlights: [
      "Open Plots and Villas (OPV): App Development, AI Agent Calling, Social Integrations, and Lead Management & CRM.",
      "Aarna Infra Developers: Responsive real estate website, mobile app, and integrated AARNA GrowthOS operations management.",
      "Win Ridge & Sanjeevani Projects: Website & app development, SEO/AEO/GEO, social brand promotion, and lead generation.",
    ],
    phrases: [
      "our clients",
      "valued clients",
      "who are your clients",
      "win ridge",
      "winridge",
      "sanjeevani projects",
      "aarna infra",
      "client reviews",
      "google reviews",
    ],
    coreKeywords: ["clients", "reviews", "testimonials", "winridge", "sanjeevani"],
    keywords: ["client", "partner", "partners", "partnerships", "review", "rating"],
    links: [
      { label: "Our Valued Clients", href: "/#valued-clients" },
      { label: "Client Reviews", href: "/#reviews" },
      { label: "Case Studies", href: "/case-studies" },
    ],
    followUps: [
      "What products do you offer?",
      "AI & Automation solutions",
      "How can I contact OPV?",
    ],
  },
  {
    id: "legal-policies",
    badge: "Governance & Legal",
    title: "Privacy Policy & Terms and Conditions",
    summary:
      "Review how OPV AI Realty Tech handles enquiry data, cookies, website usage terms, and client service governance.",
    highlights: [
      "Privacy Policy covers enquiry data collection, security measures, cookies, and contact rights.",
      "Terms & Conditions cover project deliverables, intellectual property, payments, and jurisdiction in Hyderabad, India.",
    ],
    phrases: ["privacy policy", "terms and conditions", "data protection"],
    keywords: ["privacy", "policy", "terms", "conditions", "legal", "gdpr", "cookies"],
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
    followUps: [
      "How can I contact OPV?",
      "What does OPV AI do?",
    ],
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function isExplicitlyOffTopic(normalized: string): boolean {
  if (
    OFF_TOPIC_PATTERNS.some((pattern) => pattern.test(normalized)) &&
    !/\b(?:opv|aarna|real\s+estate|cpaas|proptech|branding|win\s*ridge|winridge|sanjeevani|clients?|reviews?)\b/i.test(normalized)
  ) {
    return true;
  }
  return false;
}

function findMatchingArticles(tokens: string[]): AssistantActionLink[] {
  if (tokens.length === 0) return [];

  const matches: AssistantActionLink[] = [];

  for (const article of blogArticles) {
    const haystack = `${article.title} ${article.category} ${article.description}`.toLowerCase();
    if (tokens.some((token) => token.length >= 4 && haystack.includes(token))) {
      matches.push({ label: article.title, href: `/blog/${article.slug}` });
    }
    if (matches.length >= 2) break;
  }

  if (matches.length < 2) {
    for (const insight of insights) {
      const haystack = `${insight.title} ${insight.description}`.toLowerCase();
      if (tokens.some((token) => token.length >= 4 && haystack.includes(token))) {
        matches.push({ label: insight.title, href: `/insights/${insight.slug}` });
      }
      if (matches.length >= 2) break;
    }
  }

  return matches;
}

export function getAiAssistantReply(rawInput: string): AssistantResponse {
  const trimmed = rawInput.trim();
  const normalized = trimmed.toLowerCase();

  if (!trimmed) {
    return GREETING_RESPONSE;
  }

  if (GREETING_PATTERNS.some((pattern) => pattern.test(trimmed))) {
    return GREETING_RESPONSE;
  }

  if (isExplicitlyOffTopic(normalized)) {
    return OUT_OF_SCOPE_RESPONSE;
  }

  const tokens = tokenize(normalized);
  if (tokens.length === 0) {
    return OUT_OF_SCOPE_RESPONSE;
  }

  const scored = TOPIC_ENTRIES.map((entry) => {
    let score = 0;

    for (const phrase of entry.phrases) {
      if (normalized.includes(phrase)) {
        score += entry.id === "about-company" ? 8 : 14;
      }
    }

    for (const core of entry.coreKeywords ?? []) {
      if (tokens.includes(core)) {
        score += 6;
      }
    }

    for (const keyword of entry.keywords) {
      if (tokens.includes(keyword)) {
        score += 4;
      }
    }

    for (const ctx of entry.contextKeywords ?? []) {
      if (tokens.includes(ctx)) {
        score += 2;
      }
    }

    return { entry, score };
  })
    .filter((item) => item.score >= 4)
    .sort((left, right) => right.score - left.score);

  if (scored.length === 0) {
    return OUT_OF_SCOPE_RESPONSE;
  }

  const primary = scored[0].entry;
  const secondary = scored[1]?.score >= 4 ? scored[1].entry : undefined;

  const extraArticleLinks =
    primary.id === "blog-insights-cases" ? findMatchingArticles(tokens) : [];

  const mergedLinks: AssistantActionLink[] = [...primary.links];
  for (const link of [...extraArticleLinks, ...(secondary?.links.slice(0, 1) ?? [])]) {
    if (!mergedLinks.some((existing) => existing.href === link.href)) {
      mergedLinks.push(link);
    }
  }

  const highlights = secondary
    ? [
        ...primary.highlights.slice(0, 2),
        `Related capability — ${secondary.title}: ${secondary.summary}`,
      ]
    : primary.highlights;

  return {
    title: primary.title,
    badge: primary.badge,
    summary: primary.summary,
    highlights,
    links: mergedLinks.slice(0, 4),
    followUps: primary.followUps,
  };
}
