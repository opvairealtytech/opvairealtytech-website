import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Building2,
  Layers3,
  MessageCircle,
  Search,
  Workflow,
  BookOpen,
  Sparkles,
} from "lucide-react";

const featuredInsights = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI Agents for Business Operations",
    description:
      "How autonomous workflows and human-in-the-loop AI agents reduce repetitive coordination across sales and support.",
    icon: BrainCircuit,
    href: "/insights/ai-agents-for-business",
    readTime: "5 min read",
  },
  {
    number: "02",
    category: "DIGITAL GROWTH",
    title: "SEO, AEO & GEO: Future of Digital Discovery",
    description:
      "Structuring technical content so customers discover your brand across search engines, answer engines, and generative AI.",
    icon: Search,
    href: "/insights/seo-aeo-geo",
    readTime: "6 min read",
  },
  {
    number: "03",
    category: "BUSINESS AUTOMATION",
    title: "From Manual Work to Intelligent Automation",
    description:
      "Practical process mapping, API connectivity, and workflow governance for growing teams.",
    icon: Workflow,
    href: "/insights/business-automation",
    readTime: "4 min read",
  },
  {
    number: "04",
    category: "PROPTECH & REAL ESTATE",
    title: "How AI Property Discovery Simplifies Real Estate",
    description:
      "Lessons from Open Plots & Villas on verified listings, location intelligence, and buyer-developer workflows.",
    icon: Building2,
    href: "/insights/open-plots-and-villas-property-discovery",
    readTime: "5 min read",
  },
  {
    number: "05",
    category: "CRM & GROWTHOS",
    title: "Inside AARNA GrowthOS: Unifying CRM & Operations",
    description:
      "Replacing fragmented spreadsheets with connected lead pipelines, site visits, and channel partner visibility.",
    icon: Layers3,
    href: "/insights/aarna-growthos-operations-crm",
    readTime: "5 min read",
  },
  {
    number: "06",
    category: "OMNICHANNEL CPAAS",
    title: "OPV Connect CPaaS: WhatsApp, Smart OTP & Voice",
    description:
      "Delivering reliable authentication and customer engagement through unified APIs and DLT-ready workspaces.",
    icon: MessageCircle,
    href: "/insights/opv-connect-omnichannel-cpaas",
    readTime: "5 min read",
  },
];

export default function InsightsSection() {
  return (
    <section
      id="insights"
      aria-labelledby="insights-heading"
      className="scroll-mt-24 bg-white py-8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <BookOpen className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#075B3B]">
                OPV Insights &amp; Perspectives
              </span>
            </div>

            <h2
              id="insights-heading"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Practical Technology
              <span className="block text-[#075B3B]">
                Insights &amp; Guides.
              </span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#526577] sm:text-base">
              Implementation perspectives across AI, business automation,
              software engineering, PropTech, and digital growth.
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
          href="/insights/ai-business"
          className="group relative mt-5 block overflow-hidden rounded-3xl bg-gradient-to-br from-[#075B3B] to-[#06472F] p-5 text-white shadow-[0_18px_50px_rgba(7,91,59,0.16)] transition hover:shadow-[0_24px_60px_rgba(7,91,59,0.24)]"
        >
          <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C6A052]/40 bg-white/10 px-3 py-1">
                <Sparkles className="h-3.5 w-3.5 text-[#C6A052]" />
                <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#C6A052]">
                  Featured Perspective
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
                How AI Is Changing the Way Businesses Operate
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/80">
                Why practical AI starts with specific operational bottlenecks,
                connected data, and accountable human oversight.
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#C6A052] transition group-hover:gap-4">
              Read Article
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        {/* 6 FEATURED INSIGHT CARDS */}
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredInsights.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="group flex flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0]/60 p-4 sm:p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:bg-white hover:shadow-[0_18px_45px_rgba(38,60,80,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#647586]">
                    {item.readTime}
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
                  {item.category}
                </p>

                <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#263C50] transition-colors group-hover:text-[#075B3B]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-xs leading-6 text-[#526577]">
                  {item.description}
                </p>

                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#075B3B] transition hover:gap-3"
                >
                  Read Article
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
