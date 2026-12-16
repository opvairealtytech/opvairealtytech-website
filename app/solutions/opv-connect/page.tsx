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
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  KeyRound,
  Layers3,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Phone,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";

const SITE_URL = SITE_CONFIG.url;
const PAGE_PATH = "/solutions/opv-connect";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "OPV Connect | Omnichannel Communication & CPaaS Platform | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "One platform for every communication channel. Connect, authenticate and engage customers with WhatsApp Business, bulk and transactional SMS, smart OTP fallback, email, voice IVR and delivery analytics.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "OPV Connect | One Platform. Every Communication Channel.",
    description:
      "Enable businesses to connect, authenticate and engage customers through secure, scalable and intelligent omnichannel communication solutions.",
    url: PAGE_PATH,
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

const features = [
  {
    icon: MessageCircle,
    title: "WhatsApp Business & Campaigns",
    description:
      "Reach customers on the messaging app they check most with verified business profiles, automated notifications, interactive replies and targeted marketing broadcasts.",
  },
  {
    icon: MessageSquare,
    title: "Bulk, Transactional & Promo SMS",
    description:
      "Deliver high-volume SMS outreach, critical order updates, appointment alerts and approved promotional offers reliably across mobile networks.",
  },
  {
    icon: KeyRound,
    title: "Smart OTP & Authentication Fallback",
    description:
      "Keep logins, sign-ups and payment confirmations dependable by combining mobile OTP verification with automatic WhatsApp OTP fallback when messages face delays.",
  },
  {
    icon: Mail,
    title: "Email Campaign Infrastructure",
    description:
      "Power transactional receipts, onboarding sequences and scheduled newsletters alongside your messaging channels from one connected hub.",
  },
  {
    icon: PhoneCall,
    title: "Voice, IVR & Cloud Telephony",
    description:
      "Create guided interactive voice menus, smart call routing, automated voice alerts and cloud telephony experiences for responsive customer support.",
  },
  {
    icon: Megaphone,
    title: "Multi-Channel Campaign Management",
    description:
      "Plan, segment, schedule and orchestrate coordinated customer outreach across WhatsApp, SMS, email and voice from a single campaign workspace.",
  },
  {
    icon: Users,
    title: "Multi-Tenant Agency & Partner Support",
    description:
      "Built for digital agencies, resellers and multi-brand organizations that need separate workspaces, sender controls and client-level reporting.",
  },
  {
    icon: Code2,
    title: "Seamless Software & CRM Integration",
    description:
      "Connect messaging workflows, verification triggers and real-time status callbacks directly with websites, mobile apps, SaaS platforms and CRMs.",
  },
  {
    icon: BarChart3,
    title: "DLT Onboarding & Delivery Analytics",
    description:
      "Get guided assistance for DLT and WhatsApp Business onboarding while tracking delivery rates, campaign clicks and customer engagement in real time.",
  },
];

const platformHighlights = [
  "Unify WhatsApp, SMS, OTP, email and voice into a single vendor relationship",
  "Increase verification success with intelligent multi-channel OTP fallback",
  "Launch compliant campaigns faster with DLT and WhatsApp onboarding guidance",
  "Support both direct business usage and multi-tenant agency/reseller models",
  "Monitor message throughput, delivery confirmations and engagement trends live",
  "Available as a standalone SaaS communication platform or tailored client integration",
];

const targetCustomers = [
  {
    icon: Rocket,
    title: "Startups & Growing SMEs",
    description:
      "Set up reliable OTP sign-ups, transactional alerts and customer follow-up campaigns quickly without stitching together multiple tools.",
  },
  {
    icon: Building2,
    title: "Enterprises & Multi-Brand Teams",
    description:
      "Scale high-volume notifications, cloud telephony and region-specific campaigns with structured governance and delivery tracking.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Digital Marketing Agencies",
    description:
      "Manage client accounts, sender templates, multi-channel broadcasts and transparent performance reports inside isolated tenant workspaces.",
  },
  {
    icon: Layers3,
    title: "SaaS, CRM & Product Teams",
    description:
      "Embed dependable messaging, authentication and automated notifications directly into your software products and customer workflows.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Channel & Volume Assessment",
    description:
      "Review your customer touchpoints, verification requirements, campaign goals and expected messaging volume.",
  },
  {
    number: "02",
    title: "DLT & Sender Onboarding",
    description:
      "Complete telecom DLT registration, sender ID setup, message template approvals and WhatsApp Business verification.",
  },
  {
    number: "03",
    title: "Workspace & System Connection",
    description:
      "Configure multi-channel workflows, Smart OTP fallback rules and integrations with your CRM, website or product.",
  },
  {
    number: "04",
    title: "Launch & Live Reporting",
    description:
      "Go live with full delivery analytics, webhook visibility and ongoing campaign optimization across every channel.",
  },
];

const faqs = [
  {
    question: "What is OPV Connect?",
    answer:
      "OPV Connect is an omnichannel business communication platform designed around one clear goal: connecting, authenticating and engaging customers across WhatsApp, SMS, Smart OTP, email and voice from a single unified platform.",
  },
  {
    question: "How does Smart OTP fallback help our business?",
    answer:
      "If a traditional mobile SMS verification code is delayed due to carrier congestion, Smart OTP can automatically route the code via WhatsApp so customers complete logins, bookings and payments smoothly.",
  },
  {
    question: "Can agencies and software companies use OPV Connect for multiple clients?",
    answer:
      "Yes. OPV Connect supports multi-tenant workspaces for agencies, resellers, SaaS platforms and CRM providers, making it easy to manage separate brands, templates and analytics securely.",
  },
  {
    question: "Do you help with DLT registration and WhatsApp Business onboarding?",
    answer:
      "Yes. Our team assists with telecom DLT entity and template registration as well as WhatsApp Business API onboarding so your communication channels stay compliant and ready for production.",
  },
  {
    question: "What is the difference between transactional SMS and promotional SMS?",
    answer:
      "Transactional SMS delivers essential customer alerts such as order updates, booking confirmations and account notifications, while promotional SMS shares offers, product launches and marketing campaigns with opted-in audiences under approved DLT categories.",
  },
  {
    question: "Can we integrate OPV Connect with our CRM, website or SaaS product?",
    answer:
      "Yes. Using developer APIs, SDKs and real-time webhook callbacks, OPV Connect integrates seamlessly with CRMs, websites, mobile apps and SaaS platforms to automate messaging and sync delivery updates.",
  },
  {
    question: "Does OPV Connect support voice IVR and email campaigns as well?",
    answer:
      "Yes. Alongside WhatsApp Business and SMS, OPV Connect includes email campaign and notification infrastructure plus voice APIs, IVR call menus and cloud telephony routing.",
  },
  {
    question: "What analytics and delivery reporting are available?",
    answer:
      "You receive live visibility into message delivery rates, channel fallback events, failed numbers, campaign engagement and response trends so teams can measure performance accurately.",
  },
  {
    question: "Is OPV Connect offered as both a platform and an integration service?",
    answer:
      "Yes. Organizations can adopt OPV Connect as a unified omnichannel communication platform or partner with our team to embed its messaging, OTP and campaign capabilities directly into existing business workflows.",
  },
  {
    question: "How quickly can a business get started with OPV Connect?",
    answer:
      "Launch timelines depend primarily on DLT registration, sender approvals and WhatsApp Business verification. Our onboarding team guides you through each requirement to get your channels live smoothly.",
  },
];

const relatedSolutions = [
  {
    title: "AI & Intelligent Automation",
    href: "/solutions/ai-intelligent-automation",
  },
  {
    title: "CRM, ERP & Business Systems",
    href: "/solutions/crm-erp-business-systems",
  },
  {
    title: "SaaS, Cloud & DevOps",
    href: "/solutions/saas-cloud-devops",
  },
];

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
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      about: { "@id": `${PAGE_URL}#service` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "OPV Connect Omnichannel Communication Platform",
      serviceType: "Omnichannel Communication & CPaaS Platform",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "State", name: "Telangana" },
        { "@type": "Country", name: "India" },
        buildFaqSchema(faqs),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "OPV Connect Capabilities",
        itemListElement: features.map((item) => ({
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
          name: "OPV Connect",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function OPVConnectPage() {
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
                OPV Connect
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <MessageCircle className="h-4 w-4" />
                Service 09 · OPV Connect — CPaaS
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                One Platform.
                <span className="block text-[#075B3B]">
                  Every Communication Channel.
                </span>
                <span className="mt-3 block text-2xl font-bold text-[#526577] sm:text-3xl">
                  OPV Connect for Modern Business Engagement
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#526577] sm:text-lg">
                Connect, authenticate and engage customers across
                WhatsApp, SMS, email and voice through a secure,
                scalable and intelligent communication platform.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                Designed both as a unified SaaS communication hub and
                a seamless client integration service, OPV Connect brings
                transactional messaging, Smart OTP verification, multi-channel
                campaigns and delivery insights into one place.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss OPV Connect
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  Explore Capabilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 text-[#075B3B]" />
                Hyderabad, Telangana · Serving businesses across India
              </p>
            </div>

            {/* PLATFORM VISUAL */}
            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    OPV Connect Platform
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold">
                    Connect, Authenticate &amp; Engage
                  </h2>
                </div>
                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <MessageCircle className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: MessageCircle,
                    title: "Multi-Channel Customer Reach",
                    description:
                      "Unified WhatsApp Business, bulk/transactional SMS, email and cloud voice IVR",
                  },
                  {
                    icon: KeyRound,
                    title: "Smart OTP & Automatic Fallback",
                    description:
                      "Dependable mobile and WhatsApp authentication designed for higher verification completion",
                  },
                  {
                    icon: BarChart3,
                    title: "Campaigns, Multi-Tenancy & Analytics",
                    description:
                      "Agency-ready workspaces, DLT onboarding guidance and live delivery reporting",
                  },
                ].map((layer, index) => {
                  const Icon = layer.icon;

                  return (
                    <div key={layer.title}>
                      <div className="flex items-start gap-4 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5">
                        <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-extrabold">
                            {layer.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-[#526577]">
                            {layer.description}
                          </p>
                        </div>
                      </div>
                      {index < 2 && (
                        <div className="mx-auto h-5 w-px bg-[#C6A052]" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0F6F1] p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#075B3B]" />
                <p className="text-sm font-medium">
                  Built for secure delivery, compliance readiness and seamless product integration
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
              Unified Omnichannel Engagement
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              From Customer Verification to Full-Lifecycle Engagement
            </h2>
            <p className="mt-4 leading-8 text-[#526577]">
              Relying on separate providers for SMS alerts, OTP logins,
              WhatsApp updates, email campaigns and voice support creates
              fragmented customer experiences and blind spots in delivery
              tracking. OPV Connect brings every customer communication
              channel together under one reliable platform.
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section
        id="capabilities"
        className="scroll-mt-24 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Platform Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Every Communication Channel in One Hub
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Combine reliable messaging infrastructure, smart verification
              and multi-channel campaign tools to support every stage of
              your customer journey.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">
                    {feature.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[#526577]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHO IT SERVES & PLATFORM ADVANTAGES */}
      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Built for Diverse Organizations
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Who Uses OPV Connect
            </h2>
            <p className="mt-4 leading-8 text-[#526577]">
              Whether you need dependable verification codes for a fast-growing
              app, high-delivery marketing broadcasts or multi-tenant tools
              for agency clients, OPV Connect scales cleanly with your needs.
            </p>

            <ul className="mt-4 space-y-3.5">
              {platformHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#075B3B]" />
                  <span className="text-sm font-medium leading-7 text-[#526577]">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {targetCustomers.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Onboarding &amp; Rollout
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              From Compliance Setup to Live Engagement
            </h2>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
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

      <SolutionProofSection
        eyebrow="Platform Readiness & Integration Scope"
        heading="OPV Connect Launch Status, Channels & API Integration"
        subheading="Distinguishing the OPV Connect platform capabilities (listed under Products) from our CPaaS implementation, DLT onboarding, and CRM webhook integration services."
        cards={[
          {
            number: "01",
            badge: "Enterprise Onboarding",
            title: "Current Availability & Onboarding Status",
            description:
              "Available for guided enterprise, SaaS, and agency workspace onboarding with custom sender & DLT setup.",
            points: [
              "Multi-tenant agency & enterprise workspace provisioning",
              "Guided Indian DLT entity & template registration support",
              "Dedicated onboarding & live webhook testing",
            ],
          },
          {
            number: "02",
            badge: "Supported Channels",
            title: "Omnichannel Messaging & Authentication",
            description:
              "Unified delivery across customer-preferred channels with automated fallback rules.",
            points: [
              "WhatsApp Business API templates & interactive flows",
              "Bulk & transactional SMS with Smart WhatsApp OTP fallback",
              "Cloud Voice/IVR routing & transactional Email APIs",
            ],
          },
          {
            number: "03",
            badge: "Developer Integration",
            title: "REST APIs, Webhooks & CRM Connectors",
            description:
              "Connect OPV Connect into AARNA GrowthOS, custom web/mobile apps, or third-party ERPs.",
            points: [
              "Signed delivery-status webhooks & retry logs",
              "OTP generation/verification endpoints for login flows",
              "View platform overview on our Products page (/products#opv-connect)",
            ],
          },
        ]}
      />

      {/* FAQs */}
      <section className="py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              OPV Connect FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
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
      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Explore Related Technology Solutions
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Pair omnichannel communication with AI automation, CRM
            business systems and scalable cloud engineering.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedSolutions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30"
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
            <MessageCircle className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            One Platform. Every Communication Channel.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Ready to simplify customer verification, messaging campaigns
            and omnichannel support? Connect with our team to discuss
            OPV Connect for your business or product.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Talk to Our Team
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
