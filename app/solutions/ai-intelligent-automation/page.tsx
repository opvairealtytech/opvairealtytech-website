import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import { buildFaqSchema } from "@/lib/schema";
import SolutionProofSection from "@/app/components/solutions/SolutionProofSection";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Workflow,
  MessageSquare,
  Database,
  BarChart3,
  CheckCircle2,
  Sparkles,
  Cpu,
  MapPin,
  Building2,
  Layers3,
  ShieldCheck,
  TrendingUp,
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Plane,
  Landmark,
  ChevronRight,
  Phone,
  Megaphone,
} from "lucide-react";

// ==========================================
// SITE CONFIGURATION
// ==========================================

const SITE_URL = SITE_CONFIG.url;

const PAGE_PATH =
  "/solutions/ai-intelligent-automation";

const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const OG_IMAGE =
  `${SITE_URL}/images/opv-og-image.png`;

const PAGE_TITLE =
  "AI & Intelligent Automation Services in Hyderabad | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "Empower businesses with generative AI, autonomous AI agents, chatbots, voice calling agents, multilingual AI, machine learning, RAG systems, document processing, workflow automation, and AI-powered social media branding & marketing.";

// ==========================================
// SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },

  description: PAGE_DESCRIPTION,

  alternates: {
    canonical: PAGE_URL,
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
    url: PAGE_URL,
    siteName: "OPV AI Realty Tech",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt:
          "AI Development and Intelligent Automation by OPV AI Realty Tech",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// ==========================================
// AI DEVELOPMENT SERVICES
// ==========================================

const solutions = [
  {
    number: "01",
    icon: Sparkles,
    title: "Generative AI Development",
    description:
      "Build generative AI applications for content creation, intelligent summarization, enterprise copilots, and customer-facing assistants tailored to your workflows.",
  },
  {
    number: "02",
    icon: Bot,
    title: "Agentic AI & Autonomous AI Agents",
    description:
      "Deploy goal-driven AI agents capable of reasoning, querying connected business tools, qualifying leads, and completing multi-step operational tasks.",
  },
  {
    number: "03",
    icon: MessageSquare,
    title: "AI Chatbots & Virtual Assistants",
    description:
      "Conversational AI assistants for websites, WhatsApp, and internal portals that handle enquiries, bookings, support tickets, and human hand-offs.",
  },
  {
    number: "04",
    icon: Phone,
    title: "AI Voice Agents & Intelligent Calling",
    description:
      "Automated AI voice assistants supporting outbound outreach, inbound call routing, lead qualification, appointment confirmations, and support calls.",
  },
  {
    number: "05",
    icon: Cpu,
    title: "Multilingual & Conversational AI",
    description:
      "Natural conversational AI systems designed to engage regional and global audiences fluently across English and supported regional languages.",
  },
  {
    number: "06",
    icon: BarChart3,
    title: "Machine Learning Solutions",
    description:
      "Custom machine learning models for predictive analytics, customer segmentation, classification, anomaly detection, and demand forecasting.",
  },
  {
    number: "07",
    icon: Database,
    title: "LLM, RAG & AI Knowledge Systems",
    description:
      "Retrieval-augmented generation (RAG) knowledge engines enabling natural-language search and cited answers over approved company documents and databases.",
  },
  {
    number: "08",
    icon: Workflow,
    title: "Business Process Automation",
    description:
      "End-to-end automated workflows connecting lead capture, CRM follow-ups, approvals, notifications, and operational reporting with zero manual hand-offs.",
  },
  {
    number: "09",
    icon: Layers3,
    title: "Intelligent Document Processing",
    description:
      "Automated OCR, structured data extraction, document classification, and validation for invoices, contracts, property records, and KYC forms.",
  },
  {
    number: "10",
    icon: BrainCircuit,
    title: "AI Integration & Consulting",
    description:
      "Practical AI strategy, architecture consulting, model evaluation, and seamless integration into existing web, mobile, CRM, and ERP systems.",
  },
  {
    number: "11",
    icon: Megaphone,
    title: "AI-Powered Social Media Branding & Marketing",
    description:
      "Build consistent brand authority and inbound demand across Instagram, LinkedIn, Facebook, and YouTube with AI-generated social posts, reels scripts, ad creatives, SEO-aligned captions and hashtags, automated publishing calendars, DM/comment lead-capture agents, and real-time campaign ROI analytics.",
  },
];

// ==========================================
// INDUSTRY USE CASES
// ==========================================

const useCases = [
  {
    icon: Building2,
    title: "Real Estate",
    description:
      "AI property enquiry assistants, buyer qualification, site visit scheduling, CRM integration and automated follow-ups.",
    href: "/industries/real-estate",
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description:
      "Product enquiry chatbots, customer assistance, order-related workflows and personalized shopping support.",
    href: "/industries/retail-ecommerce",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description:
      "Appointment assistance, administrative workflows and patient communication tools with appropriate privacy safeguards.",
    href: "/industries/healthcare",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Admission enquiry assistants, student support, knowledge search and administrative automation.",
    href: "/industries/education",
  },
  {
    icon: Plane,
    title: "Hospitality, Travel & Tourism",
    description:
      "AI hospitality and travel assistants, package information, itinerary support, booking workflows and CRM integration.",
    href: "/industries/travel-tourism",
  },
  {
    icon: Landmark,
    title: "Banking & Financial Services",
    description:
      "AI-assisted customer service, document workflows, business reporting and controlled automation for financial service operations.",
    href: "/industries/banking-finance",
  },
  {
    icon: Layers3,
    title: "Enterprise & Corporate",
    description:
      "Internal knowledge assistants, workflow integration, business intelligence and enterprise process automation.",
    href: "/industries/enterprise-corporate",
  },
];

// ==========================================
// AI CAPABILITIES HIGHLIGHT
// ==========================================

const aiCapabilityTags = [
  "Generative AI & Agents",
  "Conversational & Voice AI",
  "Multilingual Assistants",
  "Machine Learning Solutions",
  "Knowledge Retrieval Systems",
  "Intelligent Document Processing",
  "Workflow & Process Automation",
  "WhatsApp Business Engagement",
  "CRM & System Integrations",
  "AI Strategy & Consulting",
  "AI-Powered Social Media Branding & Marketing",
];

// ==========================================
// BUSINESS BENEFITS
// ==========================================

const benefits = [
  {
    title: "Reduce Repetitive Work",
    description:
      "Automate suitable manual tasks so employees can focus on higher-value business activities.",
  },
  {
    title: "Improve Customer Response",
    description:
      "Provide faster responses to routine enquiries through AI-powered customer assistance.",
  },
  {
    title: "Strengthen Lead Management",
    description:
      "Capture, organize, qualify and route customer enquiries through connected workflows.",
  },
  {
    title: "Connect Existing Systems",
    description:
      "Integrate AI capabilities with compatible websites, CRM platforms and business applications.",
  },
  {
    title: "Scale Social Media Brand Reach",
    description:
      "Maintain consistent brand voice, SEO-aligned posts, and automated campaign publishing across social channels with measurable audience insights.",
  },
  {
    title: "Improve Decision-Making",
    description:
      "Use reporting, analytics and intelligent data access to support more informed business decisions.",
  },
];

// ==========================================
// DEVELOPMENT PROCESS
// ==========================================

const process = [
  {
    number: "01",
    title: "Discovery & Requirement Analysis",
    description:
      "Understand your business objectives, operational challenges, existing systems and opportunities for AI adoption.",
  },
  {
    number: "02",
    title: "AI Strategy & Solution Architecture",
    description:
      "Define the proposed AI capabilities, data requirements, integrations, security considerations and success measures.",
  },
  {
    number: "03",
    title: "Development & Integration",
    description:
      "Develop the AI solution and connect it with compatible business applications, APIs and workflows.",
  },
  {
    number: "04",
    title: "Testing, Deployment & Improvement",
    description:
      "Evaluate functionality, accuracy, reliability and user experience before deployment and subsequent refinement.",
  },
];

// ==========================================
// FAQ CONTENT
// ==========================================

const faqs = [
  {
    question:
      "What does an AI development company do?",
    answer:
      "An AI development company designs, develops and integrates software that uses artificial intelligence. Typical solutions include AI agents, chatbots, document processing, intelligent search, predictive tools and workflow automation.",
  },
  {
    question:
      "What AI development services does OPV AI Realty Tech offer?",
    answer:
      "OPV AI Realty Tech focuses on AI agents, chatbots, voice assistants, custom AI integrations, workflow automation, AI-powered data solutions and intelligent business reporting.",
  },
  {
    question:
      "Is OPV AI Realty Tech based in Hyderabad?",
    answer:
      "Yes. OPV AI Realty Tech is based in Madhapur, Hyderabad, Telangana, and provides business technology solutions for organizations across India.",
  },
  {
    question:
      "Can AI be integrated into an existing website or CRM?",
    answer:
      "In many cases, yes. AI can be connected to existing websites, CRM platforms, ERP systems and mobile applications through suitable APIs or integrations, depending on system compatibility and data access.",
  },
  {
    question:
      "How can AI automation help small businesses?",
    answer:
      "AI automation can help small businesses handle routine enquiries, organize leads, prepare information, automate follow-ups and reduce repetitive administrative work. The benefits depend on the workflow and implementation.",
  },
  {
    question:
      "Do you provide AI chatbots for WhatsApp and websites?",
    answer:
      "AI chatbots can be developed for websites and supported messaging platforms, including WhatsApp Business integrations where the necessary API access and platform approvals are available.",
  },
  {
    question:
      "How much does custom AI development cost?",
    answer:
      "AI development costs depend on the project scope, model usage, integrations, data requirements, security controls and ongoing maintenance. A requirement assessment helps determine an appropriate implementation approach and budget.",
  },
  {
    question:
      "How does AI-powered social media branding and marketing help businesses?",
    answer:
      "AI-powered social media branding and marketing automates content calendars, brand-consistent visuals and copy, SEO-driven captions and hashtags, scheduled multi-platform publishing, and DM/comment lead qualification—helping businesses grow reach, engagement, and qualified enquiries faster with measurable analytics.",
  },
  {
    question:
      "How do I start an AI project with OPV AI Realty Tech?",
    answer:
      "Share your business requirements through the contact page. The initial discussion can cover the problem, proposed use cases, integration requirements and possible next steps.",
  },
];

// ==========================================
// RELATED SOLUTIONS
// ==========================================

const relatedSolutions = [
  {
    title: "Software & Product Engineering",
    href: "/solutions/software-engineering",
  },
  {
    title: "SaaS, Cloud & DevOps",
    href: "/solutions/saas-cloud-devops",
  },
  {
    title: "CRM, ERP & Business Systems",
    href: "/solutions/crm-erp-business-systems",
  },
  {
    title: "Data, Analytics & Business Intelligence",
    href: "/solutions/data-business-intelligence",
  },
  {
    title: "Web & Mobile Development",
    href: "/solutions/web-mobile-experiences",
  },
  {
    title: "Digital Marketing & Revenue Growth",
    href: "/solutions/digital-growth-marketing",
  },
];

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function AIDevelopmentPage() {

  // ========================================
  // STRUCTURED DATA
  // ========================================

  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: PAGE_TITLE,
        description: PAGE_DESCRIPTION,
        inLanguage: "en-IN",
        about: {
          "@id": `${PAGE_URL}#service`,
        },
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        breadcrumb: {
          "@id": `${PAGE_URL}#breadcrumb`,
        },
      },

      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name:
          "AI Development & Intelligent Automation Services",
        serviceType:
          "Artificial Intelligence Software Development",
        description: PAGE_DESCRIPTION,
        url: PAGE_URL,

        provider: {
          "@id": `${SITE_URL}/#organization`,
        },

        areaServed: [
          {
            "@type": "City",
            name: "Hyderabad",
          },
          {
            "@type": "Country",
            name: "India",
          },
          buildFaqSchema(faqs),
        ],

        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AI Development Services",

          itemListElement: solutions.map((item) => ({
            "@type": "OfferCatalog",
            name: item.title,
            description: item.description,
          })),
        },
      },

      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,

        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Solutions",
            item: `${SITE_URL}/solutions`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name:
              "AI & Intelligent Automation",
            item: PAGE_URL,
          },
        ],
      },
    ],
  };

  return (
    <main className="overflow-hidden bg-white text-[#263C50]">

      {/* ====================================
          STRUCTURED DATA
      ==================================== */}

      <JsonLd data={structuredData} />

      {/* ====================================
          HERO SECTION
      ==================================== */}

      <section className="relative border-b border-[#E5E9E3] bg-[#F8F6F0]">

        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">

          {/* BREADCRUMBS */}

          <nav
            aria-label="Breadcrumb"
            className="mb-5"
          >
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#647586]">

              <li>
                <Link
                  href="/"
                  className="hover:text-[#075B3B]"
                >
                  Home
                </Link>
              </li>

              <li>
                <ChevronRight className="h-3 w-3" />
              </li>

              <li>
                <Link
                  href="/solutions"
                  className="hover:text-[#075B3B]"
                >
                  Solutions
                </Link>
              </li>

              <li>
                <ChevronRight className="h-3 w-3" />
              </li>

              <li
                aria-current="page"
                className="font-semibold text-[#075B3B]"
              >
                AI & Intelligent Automation
              </li>

            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">

            {/* HERO CONTENT */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-[#075B3B]">
                <BrainCircuit className="h-4 w-4" />
                Service 01 · AI &amp; Intelligent Automation
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[54px]">
                AI &amp; Intelligent Automation
                <span className="mt-3 block text-[#075B3B]">
                  Intelligence That Transforms Business.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
                Empower businesses with artificial intelligence, intelligent
                agents and advanced automation solutions that simplify
                operations, enhance productivity and improve customer
                experiences.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#526577] sm:text-base">
                As an AI development company in Hyderabad, OPV AI Realty Tech
                engineers generative AI, agentic AI systems, conversational and
                voice agents, RAG knowledge platforms, machine learning models,
                intelligent workflow automation, and AI-powered social media
                branding &amp; marketing across India.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss Your AI Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#ai-services"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  Explore AI Services
                  <ArrowRight className="h-4 w-4" />
                </Link>

              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 text-[#075B3B]" />
                Madhapur, Hyderabad · Serving India
              </div>

            </div>

            {/* HERO FEATURE PANEL */}

            <div className="relative">

              <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">

                <div className="flex items-center justify-between">

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0F6F1] text-[#075B3B]">
                    <Cpu className="h-5 w-5" />
                  </div>

                  <span className="rounded-full bg-[#C6A052]/10 px-4 py-2 text-xs font-bold text-[#98732F]">
                    OPV AI
                  </span>

                </div>

                <h2 className="mt-4 text-2xl font-extrabold">
                  Practical AI.
                  <span className="block text-[#075B3B]">
                    Meaningful Automation.
                  </span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#526577]">
                  Intelligent solutions built around
                  real business requirements,
                  connected systems and measurable
                  operational goals.
                </p>

                <div className="mt-4 space-y-4">

                  {[
                    "Generative AI & Agentic AI",
                    "AI Chatbots & Voice Calling Agents",
                    "Multilingual & Conversational AI",
                    "LLM, RAG & Machine Learning",
                    "Document & Workflow Automation",
                    "AI Social Media Branding & Marketing",
                  ].map((item) => (

                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-[#F8F6F0] p-4"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#075B3B]" />

                      <span className="text-sm font-semibold">
                        {item}
                      </span>
                    </div>

                  ))}

                </div>

              </div>

              <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-[#E5E9E3] bg-white px-5 py-4 shadow-lg sm:block">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-5 w-5 text-[#C6A052]" />
                  <span className="text-xs font-bold text-[#075B3B]">
                    Build Smarter • Automate Better
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ====================================
          INTRODUCTION
      ==================================== */}

      <section className="py-8">

        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Intelligent Business Technology
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Transform Business Operations
              <span className="block text-[#075B3B]">
                with Artificial Intelligence
              </span>
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Artificial intelligence is changing how
              organizations manage information,
              communicate with customers and operate
              digital business systems.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              As an AI development company in Hyderabad,
              OPV AI Realty Tech focuses on practical
              AI applications, including customer
              assistance, lead management, document
              processing, intelligent search,
              AI-powered social media branding &amp; marketing,
              and workflow automation.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              Successful AI implementation requires
              reliable data, clear business objectives,
              appropriate integrations and careful
              testing. We consider these factors
              throughout the development process.
            </p>

          </div>

          <div className="rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#075B3B]">
              <Workflow className="h-5 w-5" />
            </div>

            <h3 className="mt-4 text-2xl font-extrabold">
              AI Built for Business Outcomes
            </h3>

            <p className="mt-5 leading-8 text-[#526577]">
              Our approach starts with identifying
              the business challenge before choosing
              the technology.
            </p>

            <ul className="mt-4 space-y-4">

              {[
                "Understand the business problem",
                "Identify suitable AI use cases",
                "Plan integrations and data access",
                "Build and test the solution",
                "Measure and improve performance",
              ].map((item) => (

                <li
                  key={item}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#075B3B]" />

                  <span className="text-sm font-medium leading-7">
                    {item}
                  </span>
                </li>

              ))}

            </ul>

          </div>

        </div>
      </section>

      {/* ====================================
          AI SERVICES
      ==================================== */}

      <section
        id="ai-services"
        className="scroll-mt-24 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >

        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mx-auto mb-5 max-w-3xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Our AI Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Key Capabilities: AI &amp; Intelligent Automation
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Empower businesses with artificial intelligence, intelligent agents
              and advanced automation solutions that simplify operations, enhance
              productivity and improve customer experiences.
            </p>

          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">

            {solutions.map((item, index) => {
              const Icon = item.icon;
              const isCenteredOddLast =
                solutions.length % 2 === 1 && index === solutions.length - 1;

              return (
                <article
                  key={item.title}
                  className={`rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/25 hover:shadow-lg ${
                    isCenteredOddLast
                      ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)]"
                      : ""
                  }`.trim()}
                >

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="text-sm font-extrabold tracking-wider text-[#C6A052]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* ====================================
          INDUSTRY USE CASES
      ==================================== */}

      <section className="py-8">

        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mb-5 max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Industry Applications
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              AI Solutions Across Multiple Industries
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              AI and intelligent automation can be
              adapted to the operational requirements
              of different industries.
              These are examples of potential applications.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {useCases.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5 transition hover:border-[#075B3B]/25 hover:shadow-md"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold">
                    AI for {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] hover:underline"
                  >
                    Explore Industry
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>

                </article>
              );
            })}

          </div>

          <div className="mt-4 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] hover:underline"
            >
              View All Industries
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* ====================================
          FEATURED PRODUCT
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">

        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Featured OPV Ecosystem Product
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              AI in Real Estate:
              <span className="block text-[#075B3B]">
                Open Plots & Villas
              </span>
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Open Plots & Villas is an AI-powered
              real estate discovery portal connecting
              property buyers, owners, builders,
              developers and property professionals.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              The platform combines property discovery,
              search and filtering, property listings,
              AI-assisted content generation and
              customer enquiry experiences in one
              digital ecosystem.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              Designed for high-speed discovery and smooth
              user interactions, it demonstrates how modern
              digital experiences and AI-assisted workflows
              come together in real estate.
            </p>

            <div className="mt-5 flex flex-wrap gap-4">

              <a
                href="https://www.openplotsandvillas.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-6 py-4 text-sm font-bold text-white hover:bg-[#06472F]"
              >
                Visit Open Plots & Villas
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-6 py-4 text-sm font-bold text-[#075B3B]"
              >
                Explore Case Studies
              </Link>

            </div>

          </div>

          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-4 shadow-sm sm:p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                <Layers3 className="h-6 w-6" />
              </div>

              <h3 className="text-xl font-extrabold">
                Core AI Capabilities
              </h3>

            </div>

            <p className="mt-5 text-sm leading-7 text-[#526577]">
              Business-focused artificial intelligence
              and automation capabilities tailored to
              modern customer and operational workflows.
            </p>

            <div className="mt-4 flex flex-wrap gap-3">

              {aiCapabilityTags.map((capability) => (

                <span
                  key={capability}
                  className="rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-4 py-2 text-xs font-semibold text-[#263C50]"
                >
                  {capability}
                </span>

              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ====================================
          BENEFITS
      ==================================== */}

      <section className="py-8">

        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mb-5 max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Business Benefits
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              How AI Automation Can Help Your Business
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Well-designed AI systems can support
              productivity, customer engagement
              and operational visibility.
              Outcomes depend on the use case,
              available data and implementation quality.
            </p>

          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {benefits.map((item) => (

              <article
                key={item.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >

                <CheckCircle2 className="h-6 w-6 text-[#075B3B]" />

                <h3 className="mt-5 text-lg font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {item.description}
                </p>

              </article>

            ))}

          </div>

        </div>
      </section>

      {/* ====================================
          AI DEVELOPMENT PROCESS
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">

        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mb-5 max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Our Development Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our AI Development Process
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A structured approach to planning,
              developing, integrating and evaluating
              AI-powered business solutions.
            </p>

          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {process.map((step) => (

              <li
                key={step.number}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
              >

                <span className="text-3xl font-black text-[#C6A052]">
                  {step.number}
                </span>

                <h3 className="mt-5 text-lg font-extrabold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#526577]">
                  {step.description}
                </p>

              </li>

            ))}

          </ol>

        </div>
      </section>

      {/* ====================================
          TRUST & IMPLEMENTATION
      ==================================== */}

      <section className="py-8">

        <div className="mx-auto grid max-w-7xl items-center gap-4 sm:gap-5 px-6 sm:px-10 lg:grid-cols-2">

          <div>

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Responsible Implementation
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              AI Solutions with Practical
              <span className="block text-[#075B3B]">
                Security Considerations
              </span>
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              AI systems should be designed with
              attention to data access, privacy,
              reliability, integration requirements
              and human oversight.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              We assess these requirements during
              solution planning and recommend
              safeguards appropriate to the
              intended business use case.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {[
              {
                icon: ShieldCheck,
                title: "Security-Aware Design",
              },
              {
                icon: Database,
                title: "Data Access Planning",
              },
              {
                icon: Workflow,
                title: "Controlled Automation",
              },
              {
                icon: TrendingUp,
                title: "Continuous Evaluation",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
                >

                  <Icon className="h-5 w-5 text-[#075B3B]" />

                  <h3 className="mt-4 text-sm font-bold">
                    {item.title}
                  </h3>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      <SolutionProofSection
        eyebrow="Practical AI Workflows"
        heading="AI Agent Architectures & Implementation Examples"
        subheading="Representative agent workflows showing how tool permissions, RAG grounding, and human escalation fit into live business systems."
        cards={[
          {
            number: "01",
            badge: "Lead Qualification",
            title: "Inbound Enquiry & Voice Qualification Agent",
            description:
              "Captures web/WhatsApp/voice enquiries, validates project preferences, and updates CRM stages with human handoff.",
            points: [
              "Reads verified catalog & pricing rules via RAG",
              "Books consultation or site-visit slots via calendar API",
              "Escalates edge cases with full transcript summary",
            ],
          },
          {
            number: "02",
            badge: "Knowledge RAG",
            title: "Internal SOP & Document Copilot",
            description:
              "Answers employee or support queries directly from versioned PDFs, contracts, and policy repositories.",
            points: [
              "Permission-scoped document chunk retrieval",
              "Inline source citations to prevent hallucinations",
              "Audit log of prompts, sources, and response latency",
            ],
          },
          {
            number: "03",
            badge: "Marketing & Automation",
            title: "Social Media, CRM & WhatsApp Orchestrator",
            description:
              "Connects AI social media campaigns, DM/comment lead capture, CRM follow-ups, and automated customer notifications in one workflow.",
            points: [
              "AI-assisted social content calendars & SEO hashtag workflows",
              "Automated DM & WhatsApp enquiry sync into CRM stages",
              "Human approval gates on brand publishing & outbound actions",
            ],
          },
        ]}
      />

      {/* ====================================
          FAQ SECTION
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">

        <div className="mx-auto max-w-4xl px-6 sm:px-10">

          <div className="mb-5 text-center">

            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              AI Development FAQs
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Answers to common questions about
              AI development, business automation
              and implementation.
            </p>

          </div>

          <div className="space-y-4">

            {faqs.map((faq) => (

              <details
                key={faq.question}
                className="group rounded-xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >

                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#263C50] [&::-webkit-details-marker]:hidden">

                  {faq.question}

                  <span className="shrink-0 text-xl text-[#075B3B] group-open:rotate-45">
                    +
                  </span>

                </summary>

                <p className="mt-5 border-t border-[#E5E9E3] pt-5 text-sm leading-8 text-[#526577]">
                  {faq.answer}
                </p>

              </details>

            ))}

          </div>

        </div>
      </section>

      {/* ====================================
          RELATED SOLUTIONS
      ==================================== */}

      <section className="py-8">

        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <h2 className="text-2xl font-extrabold">
            Explore Related Business Technology Solutions
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Connect AI capabilities with software
            engineering, cloud platforms, business
            management systems and digital growth.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {relatedSolutions.map((item) => (

              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30 hover:bg-[#F8F6F0]"
              >

                <span className="text-sm font-bold">
                  {item.title}
                </span>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#075B3B] transition group-hover:translate-x-0.5" />

              </Link>

            ))}

          </div>

        </div>
      </section>

      {/* ====================================
          FINAL CTA
      ==================================== */}

      <section className="bg-[#075B3B] py-8 text-white">

        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Cpu className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Ready to Build Your AI-Powered Business?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Explore how AI agents, intelligent
            automation and custom AI integrations
            can support your business objectives.
            Share your requirements with our
            Hyderabad-based team.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Talk to Our AI Team
              <ArrowRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="dark-surface"
            />

            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.displayPhone}
            </a>

          </div>

          <p className="mt-4 text-xs tracking-[0.12em] text-white/65">
            OPV AI REALTY TECH PRIVATE LIMITED
          </p>

          <p className="mt-2 text-sm font-medium text-white/80">
            Build Smarter • Automate Better • Grow Faster
          </p>

        </div>
      </section>

    </main>
  );
}
