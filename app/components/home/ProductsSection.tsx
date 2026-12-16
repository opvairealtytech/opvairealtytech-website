import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Globe2,
  Layers3,
  MessageCircle,
  Smartphone,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const products = [
  {
    number: "01",
    category: "BUSINESS GROWTH TECHNOLOGY",
    title: "AARNA GrowthOS",
    subtitle: "Real Estate CRM & Business Management",
    description:
      "A real estate CRM and operations platform uniting lead pipelines, sales workflows, channel partner management and executive reporting.",
    icon: Layers3,
    status: "Live Platform",
    features: [
      "Lead & CRM Management",
      "Sales Workflow Management",
      "Channel Partner Management",
      "Business Analytics & Reporting",
    ],
    href: "https://www.aarnainfradevelopers.in/",
    external: true,
    ctaLabel: "Visit Platform",
  },
  {
    number: "02",
    category: "REAL ESTATE TECHNOLOGY",
    title: "Open Plots & Villas",
    subtitle: "AI-Powered Real Estate Discovery Portal",
    description:
      "An AI-powered real estate discovery portal and mobile app connecting property buyers, owners, builders and developers across India.",
    icon: Building2,
    status: "Live Platform",
    features: [
      "AI-Powered Property Discovery",
      "Property Listings & Search",
      "Buyer & Seller Connections",
      "Web & Android Experience",
    ],
    href: "https://www.openplotsandvillas.com",
    external: true,
    ctaLabel: "Visit Platform",
  },
  {
    number: "03",
    category: "MOBILE PROPERTY APP",
    title: "OPV App",
    subtitle: "Android Real Estate Discovery App",
    description:
      "An Android property discovery app for searching plots, villas, apartments and agricultural land by location with saved favourites and direct owner contact.",
    icon: Smartphone,
    status: "Live Android App",
    compactTypography: true,
    features: [
      "Location-Based Property Search",
      "Plots, Villas & Apartments",
      "Photos, Specs & Details",
      "Saved Favourites & Owner Contact",
    ],
    href: "https://play.google.com/store/apps/details?id=com.openplotsandvillas.opvapp",
    external: true,
    ctaLabel: "View on Google Play",
  },
  {
    number: "04",
    category: "REAL ESTATE WEB PORTAL",
    title: "Aarna Infra Developers",
    subtitle: "Property Discovery & Project Showcase Portal",
    description:
      "A responsive property discovery website helping buyers explore open plots, farm lands, villas and apartments around Hyderabad with direct CRM enquiry capture.",
    icon: Globe2,
    status: "Live Client Platform",
    compactTypography: true,
    features: [
      "Open Plots, Villas & Farm Lands",
      "Hyderabad Location Discovery",
      "Responsive Property Browsing",
      "Direct CRM Enquiry Routing",
    ],
    href: "https://www.aarnainfradevelopers.com/",
    external: true,
    ctaLabel: "Visit Platform",
  },
  {
    number: "05",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "OPV AI Solutions",
    subtitle: "AI Agents, Chatbots & Intelligent Automation",
    description:
      "Custom AI sales agents, conversational chatbots, RAG assistants, and intelligent workflow automation engineered for customer engagement and operations.",
    icon: BrainCircuit,
    status: "Custom Solutions",
    features: [
      "Autonomous AI & Voice Agents",
      "Website & WhatsApp Chatbots",
      "LLM & RAG Knowledge Systems",
      "CRM & Workflow Automation",
    ],
    href: "/solutions/ai-intelligent-automation",
    external: false,
    ctaLabel: "Explore AI Solutions",
  },
  {
    number: "06",
    category: "OMNICHANNEL CPAAS",
    title: "OPV Connect — CPaaS",
    subtitle: "AI-Powered Multi-Tenant CPaaS Platform",
    description:
      "Unified multi-tenant CPaaS platform for WhatsApp Business API, bulk SMS, Smart OTP fallback, voice IVR, email APIs and delivery analytics.",
    icon: MessageCircle,
    status: "Enterprise Onboarding",
    compactTypography: true,
    features: [
      "WhatsApp Business API & Campaigns",
      "Bulk, Transactional SMS & Smart OTP",
      "Voice API, Cloud IVR & Email APIs",
      "Multi-Tenant Workspaces, DLT & Webhooks",
    ],
    href: "/products#opv-connect",
    external: false,
    ctaLabel: "View OPV Connect Platform",
  },
];

export default function ProductsSection() {
  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-24 overflow-hidden bg-[#F8F6F0] py-9 text-[#263C50]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* SECTION INTRO */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#075B3B]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              The OPV Technology Ecosystem
            </span>
          </div>

          <h2
            id="products-heading"
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
          >
            Products &amp; Platforms.
            <span className="mt-2 block text-[#075B3B]">
              Built for Real Business.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-8 text-[#526577] sm:text-base">
            Beyond technology services, OPV AI Realty Tech
            develops digital products, SaaS platforms,
            AI-powered business solutions and intelligent
            management systems designed to address
            real-world industry and operational challenges.
          </p>
        </div>

        {/* PRODUCT CARDS */}
        <div className="mt-4 grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <article
                key={product.number}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white shadow-[0_10px_35px_rgba(38,60,80,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_20px_55px_rgba(38,60,80,0.10)]"
              >
                {/* CARD VISUAL */}
                <div className="relative flex min-h-[108px] items-center justify-center overflow-hidden border-b border-[#E5E9E3] bg-[#F1F5F0] p-4">
                  <div
                    aria-hidden="true"
                    className="absolute h-28 w-28 rounded-full border border-[#075B3B]/10"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute h-40 w-40 rounded-full border border-dashed border-[#C6A052]/25"
                  />

                  <div className="absolute left-5 top-4 text-[10px] font-bold tracking-[0.2em] text-[#647586]">
                    OPV / {product.number}
                  </div>

                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#075B3B]/15 bg-white shadow-[0_10px_25px_rgba(7,91,59,0.08)] transition duration-500 group-hover:scale-105">
                    <Icon
                      className="h-8 w-8 text-[#075B3B]"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="absolute bottom-3.5 right-5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-[#647586]">
                    <Globe2 className="h-3.5 w-3.5 text-[#075B3B]" />
                    OPV ECOSYSTEM
                  </div>
                </div>

                {/* CARD CONTENT */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[9px] font-extrabold tracking-[0.15em] text-[#075B3B]">
                      {product.category}
                    </span>

                    <span className="rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-3 py-1.5 text-[9px] font-semibold text-[#526577]">
                      {product.status}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-extrabold text-[#263C50] ${
                      product.compactTypography
                        ? "text-xl sm:text-2xl"
                        : "text-2xl"
                    }`}
                  >
                    {product.title}
                  </h3>

                  <p
                    className={`mt-2 font-semibold text-[#075B3B] ${
                      product.compactTypography
                        ? "text-[11px] leading-5 sm:text-xs"
                        : "text-xs"
                    }`}
                  >
                    {product.subtitle}
                  </p>

                  <p
                    className={`mt-5 text-[#526577] ${
                      product.compactTypography
                        ? "text-[13px] leading-6 sm:text-sm sm:leading-7"
                        : "text-sm leading-7"
                    }`}
                  >
                    {product.description}
                  </p>

                  {/* FEATURES */}
                  <div className="mt-4 space-y-3 border-t border-[#E8EAE5] pt-6">
                    <p className="mb-4 text-[9px] font-extrabold uppercase tracking-[0.17em] text-[#647586]">
                      Key Capabilities
                    </p>

                    {product.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />

                        <span
                          className={`text-[#526577] ${
                            product.compactTypography
                              ? "text-[11px] leading-5 sm:text-xs sm:leading-6"
                              : "text-xs leading-6"
                          }`}
                        >
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-auto pt-5">
                    <Link
                      href={product.href}
                      target={
                        product.external ? "_blank" : undefined
                      }
                      rel={
                        product.external
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={
                        product.external
                          ? "group/link inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#075B3B] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#06472F]"
                          : "group/link inline-flex w-full items-center justify-center gap-3 rounded-xl border border-[#075B3B]/20 bg-[#F8F6F0] px-5 py-3.5 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#075B3B] hover:text-white"
                      }
                    >
                      {product.ctaLabel}

                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* FINAL CTA */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-1 hover:bg-[#06472F]"
          >
            Explore All Products &amp; Platforms
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
