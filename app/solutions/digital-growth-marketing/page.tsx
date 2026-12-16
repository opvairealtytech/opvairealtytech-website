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
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronRight,
  Globe2,
  MapPin,
  Megaphone,
  MousePointerClick,
  Phone,
  Rocket,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

// =============================================
// OPV AI REALTY TECH - DIGITAL MARKETING & REVENUE GROWTH
// =============================================

const SITE_URL = SITE_CONFIG.url;
const PAGE_PATH = "/solutions/digital-growth-marketing";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "Digital Marketing & Revenue Growth Services in Hyderabad | OPV AI";

const PAGE_DESCRIPTION =
  "Accelerate business growth through data-driven marketing, intelligent customer acquisition and search visibility — SEO, AEO, GEO, Local SEO, Google Ads, Meta Ads, social media marketing, lead generation, funnel CRO, and ROI analytics.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Digital Marketing & Revenue Growth",
    "Digital marketing company in Hyderabad",
    "Search Engine Optimization (SEO)",
    "Answer Engine Optimization (AEO)",
    "Generative Engine Optimization (GEO)",
    "Local SEO and Google Business Profile",
    "Google Ads and PPC management",
    "Meta Ads and performance marketing",
    "Social media marketing Hyderabad",
    "B2B and B2C lead generation",
    "Marketing funnel and conversion optimization",
    "Marketing analytics and ROI optimization",
    "Digital growth strategy India",
    "OPV AI Realty Tech",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "OPV AI Realty Tech",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

// =============================================
// SERVICES
// =============================================

const services = [
  {
    number: "01",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    description:
      "Strengthen technical search foundations, information architecture, internal linking, and intent-aligned content for sustained organic visibility.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Answer Engine Optimization (AEO)",
    description:
      "Structure clear direct answers, organized schema markup, and FAQ-ready content designed for answer-driven search and voice discovery.",
  },
  {
    number: "03",
    icon: Bot,
    title: "Generative Engine Optimization (GEO)",
    description:
      "Improve entity clarity, factual consistency, and authoritative brand context so generative AI discovery platforms interpret your offerings accurately.",
  },
  {
    number: "04",
    icon: MapPin,
    title: "Local SEO & Google Business Profile",
    description:
      "Optimize regional search signals, location landing experiences, citations, and Google Business Profile visibility for nearby high-intent enquiries.",
  },
  {
    number: "05",
    icon: Target,
    title: "Google Ads & PPC Management",
    description:
      "Plan, launch, and refine search and display pay-per-click campaigns focused on qualified buyer intent and measurable acquisition efficiency.",
  },
  {
    number: "06",
    icon: Megaphone,
    title: "Meta Ads & Performance Marketing",
    description:
      "Run audience-segmented paid social campaigns with structured creative testing and conversion tracking tailored for scalable pipeline growth.",
  },
  {
    number: "07",
    icon: Share2,
    title: "Social Media Marketing",
    description:
      "Build consistent brand communication, content calendars, and active community engagement across relevant social platforms.",
  },
  {
    number: "08",
    icon: Users,
    title: "B2B & B2C Lead Generation",
    description:
      "Design structured customer acquisition workflows tailored for enterprise buyers and retail audiences with friction-free enquiry capture.",
  },
  {
    number: "09",
    icon: MousePointerClick,
    title: "Marketing Funnel & Conversion Optimization",
    description:
      "Refine landing page journeys, lead capture forms, messaging hierarchy, and user pathways to convert traffic into qualified conversations.",
  },
  {
    number: "10",
    icon: BarChart3,
    title: "Marketing Analytics & ROI Optimization",
    description:
      "Connect traffic, campaign spend, and enquiry outcomes into clear reporting so budgets focus on the highest-return growth channels.",
  },
];

// =============================================
// DIGITAL GROWTH CHANNELS
// =============================================

const growthChannels = [
  {
    icon: Globe2,
    title: "Organic Search",
    description:
      "Create search-friendly website structures and helpful content around relevant customer questions.",
  },
  {
    icon: Megaphone,
    title: "Digital Campaigns",
    description:
      "Plan campaign messaging, landing pages and audience journeys aligned with marketing objectives.",
  },
  {
    icon: Share2,
    title: "Social Media Presence",
    description:
      "Build consistent brand communication and useful content across appropriate social media platforms.",
  },
  {
    icon: Users,
    title: "Lead Generation",
    description:
      "Create clearer pathways for prospective customers to discover services and submit enquiries.",
  },
];

// =============================================
// SEO / AEO / GEO
// =============================================

const searchStrategies = [
  {
    icon: Search,
    short: "SEO",
    title: "Search Engine Optimization",
    description:
      "Strengthen technical foundations, search-friendly page structure, internal links and helpful content for traditional search engines.",
  },
  {
    icon: Sparkles,
    short: "AEO",
    title: "Answer Engine Optimization",
    description:
      "Create clear explanations, direct answers and well-organized information for answer-oriented discovery experiences.",
  },
  {
    icon: Bot,
    short: "GEO",
    title: "Generative Engine Optimization",
    description:
      "Improve content clarity, factual consistency and brand context for discovery through generative AI search experiences.",
  },
];

// =============================================
// CAPABILITIES
// =============================================

const capabilities = [
  "Search Engine Optimization (SEO)",
  "Answer Engine Optimization (AEO)",
  "Generative Engine Optimization (GEO)",
  "Local SEO & Google Business Profile",
  "Google Ads & PPC campaign management",
  "Meta Ads & performance marketing",
  "Social media marketing & content",
  "B2B & B2C lead generation",
  "Marketing funnel architecture",
  "Landing page & conversion optimization",
  "Campaign attribution & tracking",
  "Marketing analytics & ROI optimization",
];

// =============================================
// BENEFITS
// =============================================

const benefits = [
  {
    title: "Stronger Digital Discoverability",
    description:
      "Improve the relevance, organization and clarity of website content for audiences and search experiences.",
  },
  {
    title: "More Relevant Website Visitors",
    description:
      "Develop content and marketing strategies around the needs and search intent of your target audience.",
  },
  {
    title: "Clearer Customer Journeys",
    description:
      "Connect discovery, service exploration and enquiry pathways through a more organized website experience.",
  },
  {
    title: "Measurable Marketing Activity",
    description:
      "Use analytics and reporting to review website performance, engagement and conversion opportunities.",
  },
];

// =============================================
// PROCESS
// =============================================

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your business, target audience, website and growth objectives.",
  },
  {
    number: "02",
    title: "Research",
    description:
      "Review search topics, audience intent, competitors and digital opportunities.",
  },
  {
    number: "03",
    title: "Plan",
    description:
      "Define SEO, AEO, GEO, content and lead generation priorities.",
  },
  {
    number: "04",
    title: "Implement",
    description:
      "Develop and implement agreed website, content and marketing improvements.",
  },
  {
    number: "05",
    title: "Measure & Improve",
    description:
      "Review performance indicators and refine activities as requirements evolve.",
  },
];

// =============================================
// FAQs
// =============================================

const faqs = [
  {
    question: "What is digital marketing?",
    answer:
      "Digital marketing involves using online channels such as search engines, websites, content, social media and digital campaigns to connect businesses with relevant audiences.",
  },
  {
    question: "Does OPV AI Realty Tech offer digital marketing services in Hyderabad?",
    answer:
      "OPV AI Realty Tech is based in Hyderabad and delivers Digital Marketing & Revenue Growth capabilities spanning SEO, AEO, GEO, Local SEO & Google Business Profile, Google Ads, Meta Ads, social media marketing, lead generation, funnel conversion optimization, and ROI analytics.",
  },
  {
    question: "What is the difference between SEO, AEO and GEO?",
    answer:
      "SEO focuses on website discoverability through search engines. AEO focuses on clear and useful answers for answer-oriented experiences. GEO focuses on content clarity and discoverability in generative AI search experiences. These approaches overlap and work best with accurate, helpful content.",
  },
  {
    question: "Can SEO help a business generate leads?",
    answer:
      "SEO can help relevant audiences discover a business through organic search. Effective lead generation also depends on search intent, landing page quality, service relevance and clear enquiry pathways.",
  },
  {
    question: "What is local SEO?",
    answer:
      "Local SEO focuses on helping businesses present relevant and accurate information for location-based searches, including business profiles, location pages and locally useful website content.",
  },
  {
    question: "Can GEO guarantee visibility in AI-generated answers?",
    answer:
      "No. Generative AI platforms determine their own outputs and source selection. GEO practices may improve content clarity and discoverability, but no placement, citation or ranking can be guaranteed.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO results vary according to competition, website condition, search demand, content quality and implementation. Meaningful organic performance improvements often require sustained work over several months.",
  },
  {
    question: "How do Google Ads and Meta Ads fit into a long-term growth plan?",
    answer:
      "Google Ads captures immediate high-intent search demand, while Meta Ads expands audience reach and retargets prospective buyers. Paired with organic SEO, AEO, and GEO, paid channels accelerate lead volume while organic visibility builds compounding equity.",
  },
  {
    question: "Why focus on marketing funnel optimization and ROI analytics?",
    answer:
      "Traffic alone does not grow revenue. Optimizing landing pages, enquiry journeys, and attribution reporting ensures businesses measure true cost per qualified lead and scale the campaigns that deliver sustainable return.",
  },
  {
    question: "How much do digital marketing services cost in Hyderabad?",
    answer:
      "Pricing depends on website size, competition, service scope, content requirements, campaign activity and reporting needs. An assessment of business objectives is needed for an accurate proposal.",
  },
];

// =============================================
// STRUCTURED DATA
// =============================================

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      name: PAGE_TITLE,
      url: PAGE_URL,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Digital Marketing & Revenue Growth",
      serviceType:
        "Digital Marketing, SEO, AEO, GEO, Paid Media, Lead Generation and ROI Analytics",
      url: PAGE_URL,
      description: PAGE_DESCRIPTION,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Hyderabad",
        },
        {
          "@type": "State",
          name: "Telangana",
        },
        {
          "@type": "Country",
          name: "India",
        },
        buildFaqSchema(faqs),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Marketing & Revenue Growth Services",
        itemListElement: services.map((service) => ({
          "@type": "OfferCatalog",
          name: service.title,
          description: service.description,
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
          name: "Digital Marketing & Revenue Growth",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

// =============================================
// PAGE COMPONENT
// =============================================

export default function DigitalGrowthMarketingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">
      <JsonLd data={structuredData} />

      {/* HERO */}

      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#647586]">
              <li>
                <Link href="/" className="hover:text-[#075B3B]">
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
                Digital Marketing &amp; Revenue Growth
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <TrendingUp className="h-4 w-4" />
                Service 08 · Digital Marketing &amp; Revenue Growth
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                Digital Marketing &amp; Revenue Growth
                <span className="mt-3 block text-[#075B3B]">
                  Greater Visibility. Better Leads. Sustainable Growth.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#526577] sm:text-lg">
                Accelerate business growth through data-driven marketing,
                intelligent customer acquisition and search visibility
                strategies.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                From SEO, AEO, GEO, and Local SEO to Google Ads, Meta Ads,
                social media marketing, B2B and B2C lead generation, funnel
                conversion optimization, and ROI analytics, OPV AI Realty Tech
                turns digital reach into measurable demand.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss Your Growth Strategy
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 text-[#075B3B]" />
                Hyderabad, Telangana · Serving businesses across India
              </p>
            </div>

            {/* HERO GROWTH VISUAL */}

            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    OPV Digital Growth
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold">
                    Connected Growth Strategy
                  </h2>
                </div>

                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Search,
                    title: "SEO",
                    description: "Organic search visibility",
                  },
                  {
                    icon: Sparkles,
                    title: "AEO",
                    description: "Answer-focused content",
                  },
                  {
                    icon: Bot,
                    title: "GEO",
                    description: "AI search discoverability",
                  },
                  {
                    icon: Target,
                    title: "Lead Generation",
                    description: "Customer enquiry journeys",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                    >
                      <Icon className="h-5 w-5 text-[#075B3B]" />

                      <h3 className="mt-4 font-extrabold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-[#526577]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5">
                <p className="text-sm font-bold">
                  Digital Growth Framework
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    "Discover",
                    "Engage",
                    "Convert",
                    "Improve",
                  ].map((stage, index) => (
                    <div
                      key={stage}
                      className="flex items-center gap-2"
                    >
                      <span className="rounded-lg border border-[#075B3B]/15 bg-white px-3 py-2 text-xs font-bold text-[#075B3B]">
                        {stage}
                      </span>

                      {index < 3 && (
                        <ArrowRight className="h-3 w-3 text-[#C6A052]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0F6F1] p-4">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#075B3B]" />
                <p className="text-sm font-medium">
                  Marketing activities aligned with business goals
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Build Your Digital Presence
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Digital Marketing That Connects Visibility with Business Growth
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Growing a digital business involves more
              than launching a website. Customers
              need to discover your services,
              understand your value and find
              a clear way to connect with you.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              A coordinated approach to search,
              content, digital campaigns and lead
              generation can create a more useful
              customer journey from discovery
              through enquiry.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section
        id="services"
        className="scroll-mt-24 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Key Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Digital Marketing &amp; Revenue Growth Capabilities
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Accelerate business growth through data-driven marketing,
              intelligent customer acquisition and search visibility
              strategies.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-extrabold tracking-wider text-[#C6A052]">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#526577]">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* GROWTH CHANNELS */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Digital Growth Channels
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Reach Your Audience Across Digital Channels
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Different digital channels support
              different stages of the customer
              journey. Their roles should be
              considered as part of one
              connected marketing strategy.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {growthChannels.map((channel) => {
              const Icon = channel.icon;

              return (
                <article
                  key={channel.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5 transition hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold">
                    {channel.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#526577]">
                    {channel.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO + AEO + GEO */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Search in the AI Era
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              SEO + AEO + GEO: A Broader Approach to Discoverability
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Search behavior continues to evolve.
              Businesses need accurate, helpful
              and well-organized information
              that serves people across traditional
              search engines and AI-powered experiences.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
            {searchStrategies.map((strategy) => {
              const Icon = strategy.icon;

              return (
                <article
                  key={strategy.short}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-3xl font-extrabold text-[#075B3B]">
                    {strategy.short}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-[#98732F]">
                    {strategy.title}
                  </p>

                  <p className="mt-5 leading-8 text-[#526577]">
                    {strategy.description}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="mt-5 text-center text-sm text-[#647586]">
            Search rankings, AI citations and platform placements
            depend on multiple factors and cannot be guaranteed.
          </p>
        </div>
      </section>

      {/* CAPABILITIES */}

      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Digital Growth Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              A Connected Digital Growth Toolkit
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Every business has different audiences
              and growth priorities. We help identify
              relevant marketing activities and
              organize them into a practical
              digital growth strategy.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-bold text-[#075B3B] hover:underline"
            >
              Discuss Your Marketing Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#075B3B]" />

                <span className="text-sm font-medium leading-7 text-[#526577]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS BENEFITS */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Business Value
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Turn Digital Activity into Growth Opportunities
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A coordinated marketing strategy
              can connect digital visibility,
              audience engagement and
              customer enquiry generation.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                  Benefit {String(index + 1).padStart(2, "0")}
                </p>

                <h3 className="mt-4 text-xl font-extrabold">
                  {benefit.title}
                </h3>

                <p className="mt-4 leading-8 text-[#526577]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Digital Marketing & Growth Process
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A structured approach keeps marketing
              activities aligned with your audience,
              business objectives and relevant
              performance indicators.
            </p>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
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

      <SolutionProofSection
        eyebrow="Measurement & Attribution"
        heading="Campaign Attribution & Search Visibility Framework"
        subheading="Every SEO, AEO, GEO, and paid-acquisition campaign is wired to verifiable CRM pipeline events—not vanity impressions."
        cards={[
          {
            number: "01",
            badge: "SEO / AEO / GEO",
            title: "Technical & AI Discovery Architecture",
            description:
              "Structure canonical metadata, JSON-LD schemas, and original guides so Google and AI engines cite your brand accurately.",
            points: [
              "Clean canonical URLs & zero content duplication",
              "Entity-linked Organization, Service & FAQ schemas",
              "Topic clusters aligned to buyer search intent",
            ],
          },
          {
            number: "02",
            badge: "Paid Acquisition",
            title: "Google & Meta Funnel Engineering",
            description:
              "Pair high-intent ad groups with fast, dedicated landing pages and instant WhatsApp/CRM capture.",
            points: [
              "UTM & conversion-API (CAPI) event tracking",
              "Landing page A/B clarity & form friction audits",
              "Lead quality feedback loops from sales CRM",
            ],
          },
          {
            number: "03",
            badge: "Reporting Clarity",
            title: "Verifiable Pipeline Reporting",
            description:
              "Measure cost per qualified enquiry, site-visit/demo conversion, and channel ROI transparently.",
            points: [
              "Direct CRM source-to-closure attribution",
              "Weekly search console & keyword movement logs",
              "Transparent dashboards without inflated metrics",
            ],
          },
        ]}
      />

      {/* FAQ */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Digital Marketing &amp; Revenue Growth FAQs
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Common questions about search visibility, AI-era discoverability,
              paid performance campaigns, lead generation, and ROI optimization.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                  {faq.question}

                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl text-[#075B3B] transition-transform group-open:rotate-45"
                  >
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

      {/* RELATED SOLUTIONS */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Explore Related Technology Solutions
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Connect digital marketing with
            AI automation, customer management
            and business intelligence.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "AI & Intelligent Automation",
                href: "/solutions/ai-intelligent-automation",
              },
              {
                title: "Data, Analytics & Business Intelligence",
                href: "/solutions/data-business-intelligence",
              },
              {
                title: "CRM, ERP & Business Systems",
                href: "/solutions/crm-erp-business-systems",
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-5 transition hover:border-[#075B3B]/30"
              >
                <span className="text-sm font-bold">
                  {item.title}
                </span>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#075B3B]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="bg-[#075B3B] py-8 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Rocket className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Ready to Build Your Digital Growth Strategy?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Tell us about your website, SEO,
            marketing objectives and lead
            generation requirements. Explore
            a strategy aligned with your business.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Discuss Your Growth Plan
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

          <p className="mt-4 text-xs tracking-widest text-white/65">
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
