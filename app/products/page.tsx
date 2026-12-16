import type { Metadata } from "next";
import Link from "next/link";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import CalendlyButton from "../components/contact/CalendlyButton";
import JsonLd from "@/app/components/shared/JsonLd";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BrainCircuit,
  ChartNoAxesCombined,
  Cloud,
  Code2,
  Database,
  MessageSquareText,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Globe2,
  Layers3,
  Smartphone,
} from "lucide-react";

// ==========================================
// SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: {
    absolute: "Our Products | OPV AI Realty Tech Private Limited",
  },
  description:
    "Explore OPV AI Realty Tech products and digital platforms, including AARNA GrowthOS, Open Plots & Villas, OPV App, Aarna Infra Developers, OPV AI Solutions, and OPV Connect CPaaS.",
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Our Products | OPV AI Realty Tech",
    description:
      "Discover technology products and intelligent business platforms from OPV AI Realty Tech.",
    url: "/products",
    siteName: "OPV AI Realty Tech",
    type: "website",
  },
};

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
  {
    id: "aarna-growthos",
    number: "01",
    name: "AARNA GrowthOS",
    category: "Business Growth Platform",
    status: "Live Platform",
    description:
      "A real estate CRM and operations management platform connecting enquiry pipelines, site visits, sales workflows, channel partners, and executive reporting.",
    icon: ChartNoAxesCombined,
    features: [
      "Leads, site visits & sales pipeline",
      "Channel partner & commission tracking",
      "Automated follow-up workflows",
      "Real-time operational dashboards",
    ],
    href: "https://www.aarnainfradevelopers.in/",
    external: true,
    label: "Explore Live Platform",
  },
  {
    id: "open-plots-and-villas",
    number: "02",
    name: "Open Plots & Villas",
    category: "Real Estate Technology",
    status: "Live Platform",
    description:
      "An AI-powered real estate discovery portal and Android mobile app connecting property seekers, owners, builders, developers, and agents across India.",
    icon: Building2,
    features: [
      "Location-based property discovery",
      "Verified plots, villas & land listings",
      "AI-assisted buyer & seller workflows",
      "Web portal and Android mobile app",
    ],
    href: "https://www.openplotsandvillas.com",
    external: true,
    label: "Explore Live Platform",
  },
  {
    id: "opv-app",
    number: "03",
    name: "OPV App",
    category: "Mobile Property App",
    status: "Live Android App",
    description:
      "An Android real estate mobile application for discovering residential and commercial plots, villas, apartments, and agricultural land with location search, property photos, saved favourites, and direct owner contact.",
    icon: Smartphone,
    features: [
      "Search properties by location",
      "Plots, villas, apartments & land",
      "Property photos & full details",
      "Saved favourites & owner contact",
    ],
    href: "https://play.google.com/store/apps/details?id=com.openplotsandvillas.opvapp",
    external: true,
    label: "View on Google Play",
  },
  {
    id: "aarna-infra-developers",
    number: "04",
    name: "Aarna Infra Developers",
    category: "Real Estate Web Platform",
    status: "Live Client Platform",
    description:
      "A responsive property discovery website showcasing open plots, farm lands, villas, and apartments around Hyderabad with location guides and direct CRM enquiry routing.",
    icon: Globe2,
    features: [
      "Open plots, villas & farm lands",
      "Hyderabad location & project guides",
      "Responsive property showcase UX",
      "Direct CRM lead & enquiry routing",
    ],
    href: "https://www.aarnainfradevelopers.com/",
    external: true,
    label: "Explore Live Platform",
  },
  {
    id: "opv-ai-solutions",
    number: "05",
    name: "OPV AI Solutions",
    category: "Artificial Intelligence",
    status: "Custom Solutions",
    description:
      "AI-powered sales agents, conversational chatbots, RAG assistants, and intelligent automation systems designed for customer engagement and operational workflows.",
    icon: BrainCircuit,
    features: [
      "AI agents & virtual assistants",
      "Website & WhatsApp chatbots",
      "Lead qualification & routing",
      "Intelligent workflow automation",
    ],
    href: "/solutions/ai-intelligent-automation",
    external: false,
    label: "Explore AI Solutions",
  },
  {
    id: "opv-connect",
    number: "06",
    name: "OPV Connect — CPaaS",
    category: "Omnichannel CPaaS Platform",
    status: "Enterprise Onboarding",
    description:
      "A multi-tenant CPaaS platform uniting WhatsApp Business API, Smart OTP authentication fallback, bulk/transactional SMS, cloud Voice/IVR, Email APIs, DLT onboarding, and delivery analytics.",
    icon: MessageSquareText,
    features: [
      "WhatsApp Business API & campaigns",
      "Bulk, transactional SMS & Smart OTP",
      "Voice API, Cloud IVR & Email APIs",
      "Multi-tenant workspaces, DLT & webhooks",
    ],
    href: "/solutions/opv-connect",
    external: false,
    label: "View API & Integration Details",
  },
];

// ==========================================
// TECHNOLOGY CAPABILITIES
// ==========================================

const capabilities = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Custom digital platforms and software solutions built around business requirements.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "Artificial intelligence and automation concepts for modern business workflows.",
  },
  {
    icon: Database,
    title: "Data & Business Intelligence",
    description:
      "Technology foundations for organizing business data and supporting better decisions.",
  },
  {
    icon: Cloud,
    title: "Cloud & SaaS",
    description:
      "Cloud-oriented architectures and scalable software product development.",
  },
  {
    icon: MessageSquareText,
    title: "Customer Engagement",
    description:
      "Digital experiences and technology-assisted customer communication.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Technology",
    description:
      "Security-conscious development practices for business technology systems.",
  },
];

// ==========================================
// BUSINESS PRINCIPLES
// ==========================================

const principles = [
  "Business-focused thinking",
  "Scalable technology approach",
  "AI-enabled innovation",
  "Connected digital experiences",
];

// ==========================================
// FAQ DATA
// ==========================================

const faqs = [
  {
    question: "What products does OPV AI Realty Tech offer?",
    answer:
      "OPV AI Realty Tech offers six products and platforms: AARNA GrowthOS, Open Plots & Villas, OPV App (Android mobile app on Google Play), Aarna Infra Developers property portal, OPV AI Solutions, and OPV Connect (Omnichannel CPaaS Platform).",
  },
  {
    question: "What is the OPV App?",
    answer:
      "OPV App is our live Android mobile application on Google Play for searching residential and commercial plots, villas, apartments, and agricultural land by location, browsing property details and photos, saving favourites, and contacting property owners directly.",
  },
  {
    question: "What is OPV Connect CPaaS?",
    answer:
      "OPV Connect is our multi-tenant CPaaS communication and authentication platform supporting WhatsApp Business API, bulk and transactional SMS, Smart OTP with WhatsApp fallback, Voice/IVR, Email APIs, developer webhooks, and DLT onboarding.",
  },
  {
    question: "What is Open Plots & Villas?",
    answer:
      "Open Plots & Villas is an AI-powered real estate discovery platform designed around property search, listings and digital property experiences.",
  },
  {
    question: "What is AARNA GrowthOS?",
    answer:
      "AARNA GrowthOS is a business growth platform initiative focused on digital operations, business workflows and technology-enabled growth activities.",
  },
  {
    question: "Can OPV develop custom technology products?",
    answer:
      "Yes. OPV AI Realty Tech provides software development, AI, automation and digital technology services based on business requirements.",
  },
  {
    question: "How can I enquire about an OPV product?",
    answer:
      "You can contact the OPV team through the website contact page to discuss product information and business requirements.",
  },
];

// ==========================================
// FAQ STRUCTURED DATA
// ==========================================

const faqSchema = buildFaqSchema(faqs);
const breadcrumbSchema = buildBreadcrumbSchema(
  [
    { name: "Home", item: "/" },
    { name: "Products", item: "/products" },
  ],
  `${SITE_CONFIG.url}/products#breadcrumb`
);

// ==========================================
// PRODUCTS PAGE
// ==========================================

export default function ProductsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">

      {/* STRUCTURED DATA */}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [faqSchema, breadcrumbSchema],
        }}
      />

      {/* ======================================
          01 — HERO SECTION
      ====================================== */}

      <section className="relative overflow-hidden border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Products
            </span>
          </nav>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
            <Zap className="h-4 w-4" />
            Our Products &amp; Platforms
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
            Technology Products
            <span className="block text-[#075B3B]">
              Built for Business Growth.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
            Discover digital platforms and intelligent
            technology solutions from OPV AI Realty Tech.
            We bring together AI, software engineering
            and business-focused innovation to support
            modern organizations.
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#our-products"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
            >
              Contact Our Team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* PRODUCT CATEGORY HIGHLIGHTS */}

          <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-5 border-t border-[#E5E9E3] pt-5 sm:grid-cols-4">
            {[
              ["01", "Live Platform"],
              ["AI", "Intelligent Solutions"],
              ["SaaS", "Business Technology"],
              ["360°", "Digital Capabilities"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-extrabold text-[#075B3B]">
                  {value}
                </p>

                <p className="mt-2 text-xs text-[#647586]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          02 — INTRODUCTION
      ====================================== */}

      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Innovation in Action
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
              One Technology Vision.
              <span className="block text-[#075B3B]">
                Multiple Digital Solutions.
              </span>
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#526577] sm:text-base">
            Our product ecosystem unites real estate web portals, the OPV
            Android mobile app, connected CRM and business management systems,
            OPV AI Solutions, and OPV Connect multi-tenant CPaaS communication
            infrastructure.
          </p>
        </div>
      </section>

      {/* ======================================
          03 — PRODUCTS GRID
      ====================================== */}

      <section
        id="our-products"
        className="scroll-mt-28 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Product Ecosystem
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Explore Our Products
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Digital platforms and technology solutions
              designed around evolving business needs.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {products.map((product, index) => {
              const Icon = product.icon;
              const isCenteredOddLast =
                products.length % 2 === 1 && index === products.length - 1;

              return (
                <article
                  id={product.id}
                  key={product.number}
                  className={`group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/25 hover:shadow-[0_18px_45px_rgba(38,60,80,0.07)] ${
                    isCenteredOddLast
                      ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)]"
                      : ""
                  }`.trim()}
                >
                  {/* PRODUCT HEADER */}

                  <div className="border-b border-[#E5E9E3] bg-white p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0F6F1] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-2xl font-extrabold text-[#C6A052]">
                        {product.number}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#075B3B]">
                        {product.category}
                      </span>

                      <span className="rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-3 py-1 text-[11px] font-semibold text-[#526577]">
                        {product.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#263C50] sm:text-3xl">
                      {product.name}
                    </h3>
                  </div>

                  {/* PRODUCT DETAILS */}

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <p className="text-sm leading-8 text-[#526577]">
                      {product.description}
                    </p>

                    <div className="mt-4">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#263C50]">
                        Key Focus Areas
                      </h4>

                      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                        {product.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm leading-6 text-[#526577]"
                          >
                            <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#075B3B]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-5">
                      {product.external ? (
                        <a
                          href={product.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] transition group-hover:gap-3"
                        >
                          {product.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <Link
                          href={product.href}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] transition group-hover:gap-3"
                        >
                          {product.label}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          04 — TECHNOLOGY FOUNDATION
      ====================================== */}

      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Technology Foundation
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Technology Behind Our Solutions
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Our technology capabilities support
              the development and evolution of
              digital products, business platforms
              and intelligent systems.
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30 hover:shadow-[0_10px_30px_rgba(38,60,80,0.05)]"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-lg font-extrabold text-[#263C50]">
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

      {/* ======================================
          05 — BUSINESS APPROACH
      ====================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:px-10 lg:grid-cols-2 lg:items-center">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Our Approach
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
              Designed Around
              <span className="block text-[#075B3B]">
                Real Business Needs.
              </span>
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              We focus on understanding business
              requirements before shaping technology
              solutions. Our approach combines
              software engineering, AI, automation
              and digital experiences to address
              practical operational challenges.
            </p>

            <Link
              href="/solutions"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Explore Our Solutions
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((item, index) => (
              <article
                key={item}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                  <Layers3 className="h-5 w-5" />
                </div>

                <span className="mt-5 block text-sm font-extrabold text-[#C6A052]">
                  0{index + 1}
                </span>

                <h3 className="mt-3 text-base font-extrabold leading-7 text-[#263C50]">
                  {item}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          06 — FREQUENTLY ASKED QUESTIONS
      ====================================== */}

      <section className="bg-white py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">

          <div className="mb-5 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Questions About Our Products
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-bold text-[#263C50] sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.question}

                  <span
                    aria-hidden="true"
                    className="text-2xl text-[#075B3B] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#526577]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          07 — FINAL CTA
      ====================================== */}

      <section className="bg-white px-6 pb-12 sm:px-10 sm:pb-14">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-5 py-7 text-center sm:px-8 sm:py-8">

          <h2 className="mx-auto max-w-3xl text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
            Have a Business Idea or
            <span className="block text-[#075B3B]">
              Product Requirement?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526577]">
            Let us discuss how OPV AI Realty Tech
            can help shape your next digital
            product or technology solution.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="card-outline"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
