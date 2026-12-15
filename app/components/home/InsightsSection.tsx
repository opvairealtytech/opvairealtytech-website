import Link from "next/link";
import CalendlyButton from "../contact/CalendlyButton";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Layers3,
  MessageCircle,
  Search,
  Workflow,
  Code2,
  Database,
  ShieldCheck,
  Sparkles,
  BookOpen,
  Lightbulb,
} from "lucide-react";

const insights = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "How AI Agents Are Transforming Modern Business Operations",
    description:
      "Explore how intelligent AI agents can support customer interactions, automate workflows and help businesses operate more efficiently.",
    icon: BrainCircuit,
    href: "/insights/ai-agents-for-business",
    type: "Technology Perspective",
  },
  {
    number: "02",
    category: "SAAS & SOFTWARE",
    title: "Building Scalable SaaS Products for Growing Businesses",
    description:
      "Understand the key considerations behind developing digital products, from MVP planning and architecture to product scalability.",
    icon: Code2,
    href: "/insights/scalable-saas-development",
    type: "Product Engineering",
  },
  {
    number: "03",
    category: "DIGITAL GROWTH",
    title: "SEO, AEO & GEO: Understanding the Future of Digital Discovery",
    description:
      "Explore how businesses can strengthen their digital visibility across traditional search engines and AI-powered discovery experiences.",
    icon: Search,
    href: "/insights/seo-aeo-geo",
    type: "Digital Strategy",
  },
  {
    number: "04",
    category: "BUSINESS AUTOMATION",
    title: "Why Connected CRM and Automation Matter for Business Growth",
    description:
      "Discover how connected customer management systems and automated workflows can improve business processes.",
    icon: Workflow,
    href: "/insights/crm-business-automation",
    type: "Business Technology",
  },
  {
    number: "05",
    category: "CLOUD & DATA",
    title: "How Cloud Technology and Business Intelligence Work Together",
    description:
      "Learn how cloud infrastructure, data integration and analytics can support better visibility and informed business decisions.",
    icon: Database,
    href: "/insights/cloud-business-intelligence",
    type: "Technology Explainer",
  },
  {
    number: "06",
    category: "CYBERSECURITY",
    title: "Building Secure Digital Foundations for Modern Businesses",
    description:
      "Understand the importance of application security, access management, data protection and responsible technology practices.",
    icon: ShieldCheck,
    href: "/insights/business-cybersecurity",
    type: "Security & Technology",
  },
  {
    number: "07",
    category: "PROPTECH & REAL ESTATE",
    title: "How AI Property Discovery Is Simplifying Real Estate Across India",
    description:
      "Explore how Open Plots & Villas connects buyers, sellers, agents, builders and developers across India with intelligent property discovery.",
    icon: Building2,
    href: "/insights/open-plots-and-villas-property-discovery",
    type: "OPV Product Insight",
  },
  {
    number: "08",
    category: "CRM & GROWTHOS",
    title: "Inside AARNA GrowthOS: Unifying Real Estate CRM & Operations",
    description:
      "Discover how AARNA GrowthOS centralizes lead pipelines, workflow automation, channel partners and real-time operational control.",
    icon: Layers3,
    href: "/insights/aarna-growthos-operations-crm",
    type: "OPV Product Insight",
  },
  {
    number: "09",
    category: "OMNICHANNEL CPAAS",
    title: "OPV Connect CPaaS: Unifying WhatsApp, Smart OTP, SMS & Voice",
    description:
      "Learn how OPV Connect streamlines WhatsApp Business API, Smart OTP fallback, bulk SMS, voice IVR and delivery analytics in one hub.",
    icon: MessageCircle,
    href: "/insights/opv-connect-omnichannel-cpaas",
    type: "OPV Product Insight",
  },
];

export default function InsightsSection() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <BookOpen className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#075B3B]">
                OPV Insights &amp; Perspectives
              </span>
            </div>

            <h2
              id="insights-heading"
              className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Ideas That Shape
              <span className="block text-[#075B3B]">
                The Digital Future.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
              Explore ideas, technology perspectives and practical insights
              across artificial intelligence, software, SaaS, automation,
              cybersecurity and digital business growth.
            </p>
          </div>

          <Link
            href="/insights"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#075B3B]/25 bg-white px-6 py-3.5 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
          >
            Explore All Insights
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        {/* FEATURED INSIGHT */}
        <Link
          href="/insights/ai-agents-for-business"
          className="group relative mt-14 block overflow-hidden rounded-3xl bg-gradient-to-br from-[#075B3B] to-[#06472F] p-7 text-white shadow-[0_18px_50px_rgba(7,91,59,0.16)] transition hover:shadow-[0_24px_60px_rgba(7,91,59,0.24)] sm:p-10 lg:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#C6A052]/15 blur-[100px]"
          />

          <div className="relative grid gap-9 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A052]/40 bg-white/10 px-3 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#C6A052]" />
                <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#C6A052]">
                  Featured Topic
                </span>
              </div>

              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6A052]">
                Artificial Intelligence &amp; Business
              </p>

              <h3 className="mt-4 max-w-xl text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
                The Next Era of Business Is Intelligent, Connected &amp; Automated.
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-8 text-white/80">
                Discover how generative AI, intelligent agents and connected
                automation systems are creating new possibilities for modern
                businesses.
              </p>

              <span className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C6A052] transition group-hover:gap-5">
                Explore This Topic
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>

            {/* FEATURED VISUAL */}
            <div className="relative flex min-h-[230px] items-center justify-center">
              <div className="absolute h-56 w-56 rounded-full border border-white/15" />
              <div className="absolute h-40 w-40 rounded-full border border-dashed border-[#C6A052]/40" />

              <div className="relative flex h-32 w-32 flex-col items-center justify-center rounded-[28px] border border-[#C6A052]/40 bg-white/10 backdrop-blur-sm transition duration-500 group-hover:scale-105">
                <BrainCircuit className="h-12 w-12 text-[#C6A052]" />
                <span className="mt-2 text-xs font-extrabold tracking-[0.15em] text-white">
                  INTELLIGENT AI
                </span>
              </div>

              <div className="absolute left-[8%] top-[14%] rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-[10px] font-bold text-white/90">
                  <Workflow className="h-4 w-4 text-[#C6A052]" />
                  Automation
                </span>
              </div>

              <div className="absolute bottom-[12%] right-[5%] rounded-xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
                <span className="flex items-center gap-2 text-[10px] font-bold text-white/90">
                  <Database className="h-4 w-4 text-[#C6A052]" />
                  Business Data
                </span>
              </div>
            </div>
          </div>
        </Link>

        {/* INSIGHT GRID */}
        <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Explore Knowledge
            </p>

            <h3 className="mt-3 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              Explore Technology &amp; Business Insights.
            </h3>
          </div>

          <p className="max-w-md text-xs leading-6 text-[#647586]">
            Perspectives across the technologies and ideas shaping business
            transformation.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group flex flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:bg-white hover:shadow-[0_18px_45px_rgba(38,60,80,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] transition duration-300 group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <span className="text-xs font-extrabold text-[#C6A052]">
                    {item.number}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
                  {item.category}
                </p>

                <h3 className="mt-3 min-h-[72px] text-lg font-extrabold leading-7 text-[#263C50] transition-colors group-hover:text-[#075B3B]">
                  {item.title}
                </h3>

                <p className="mt-3 min-h-[95px] text-xs leading-7 text-[#526577]">
                  {item.description}
                </p>

                <div className="mt-5 border-t border-[#E5E9E3] pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#647586]">
                    {item.type}
                  </span>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#075B3B] transition hover:gap-3"
                >
                  Explore Insight
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-8 text-center sm:p-10">
          <div className="flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#075B3B]">
              <Lightbulb className="h-6 w-6" />
            </div>
          </div>

          <h3 className="mt-5 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
            Stay Curious. Think Ahead. Build Better.
          </h3>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#526577]">
            Follow the ideas, emerging technologies and business innovations
            shaping the digital future.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-1 hover:bg-[#06472F]"
            >
              Connect With OPV
              <ArrowRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="pill-outline"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
