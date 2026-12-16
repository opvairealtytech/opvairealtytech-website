import type { Metadata } from "next";
import Link from "next/link";
import CalendlyButton from "../components/contact/CalendlyButton";
import InsightsHubCatalog from "../components/insights/InsightsHubCatalog";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { hubInsights, INSIGHT_CATEGORIES } from "@/lib/content/articles";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "../components/shared/JsonLd";

// ==========================================
// SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: {
    absolute: "Insights & Technology Perspectives | OPV AI Realty Tech",
  },
  description:
    "Explore insights from OPV AI Realty Tech on artificial intelligence, software engineering, business automation, digital growth, PropTech, and OPV product updates.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Insights & Technology Perspectives | OPV AI Realty Tech",
    description:
      "Practical engineering guides, AI perspectives, and product updates for building smarter, connected businesses.",
    url: "/insights",
    siteName: "OPV AI Realty Tech",
    type: "website",
  },
};

const principles = [
  {
    icon: Target,
    title: "Business-first thinking",
    description:
      "Technology should solve a concrete operational problem and support a clear objective.",
  },
  {
    icon: ShieldCheck,
    title: "Trust and responsibility",
    description:
      "Security, reliability, and responsible AI guardrails matter at every stage.",
  },
  {
    icon: Lightbulb,
    title: "Practical innovation",
    description:
      "The best innovation is usable, maintainable, and grounded in real workflows.",
  },
  {
    icon: TrendingUp,
    title: "Continuous improvement",
    description:
      "Digital systems should evolve cleanly as customer expectations and scale change.",
  },
];

export default function InsightsPage() {
  const pageUrl = `${SITE_CONFIG.url}/insights`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Insights & Technology Perspectives | OPV AI Realty Tech",
        description:
          "Explore insights from OPV AI Realty Tech on artificial intelligence, business automation, software engineering, PropTech, and digital growth.",
        isPartOf: {
          "@id": `${SITE_CONFIG.url}/#website`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", item: "/" },
          { name: "Insights", item: "/insights" },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main
      id="insights"
      className="min-h-screen overflow-x-clip bg-white text-[#263C50]"
    >
      <JsonLd data={schema} />

      {/* 01 — HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-8 sm:px-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap gap-2 text-xs text-[#647586]"
            >
              <Link href="/" className="hover:text-[#075B3B]">
                Home
              </Link>
              <span>/</span>
              <span aria-current="page" className="font-semibold text-[#075B3B]">
                Insights
              </span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              <Sparkles className="h-4 w-4" />
              OPV Knowledge Hub
            </div>

            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
              Ideas for a
              <span className="text-[#075B3B]"> Smarter</span>
              <span className="block">Digital Future.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
              Explore practical perspectives on AI agents, scalable SaaS,
              business automation, PropTech, and digital growth—consolidated in
              one unified OPV Knowledge Hub.
            </p>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              <Link
                href="#latest-insights"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Browse Articles
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B]"
              >
                Talk to Our Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_50px_rgba(38,60,80,0.05)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0F6F1] text-[#075B3B]">
                  <BrainCircuit className="h-5 w-5" />
                </div>

                <span className="rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#075B3B]">
                  {INSIGHT_CATEGORIES.length} Topics
                </span>
              </div>

              <h2 className="mt-5 text-2xl font-extrabold leading-snug text-[#263C50]">
                Engineering depth.
                <span className="block text-[#075B3B]">
                  Practical business clarity.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#526577]">
                Each perspective lives on its own dedicated article page for
                focused reading and clear reference.
              </p>

              <div className="mt-4 space-y-3">
                {[
                  "AI & Emerging Technologies",
                  "Software & Product Engineering",
                  "Business Automation & CRM",
                  "PropTech, Growth & OPV Updates",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-3.5"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-[#C6A052]">
                      0{index + 1}
                    </span>

                    <span className="text-sm font-semibold text-[#526577]">
                      {item}
                    </span>

                    <CheckCircle2 className="ml-auto h-4 w-4 shrink-0 text-[#075B3B]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — FEATURED PERSPECTIVE */}
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <div className="grid overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white md:grid-cols-2">
          <div className="flex flex-col justify-between bg-[#F8F6F0] p-4 sm:p-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <Sparkles className="h-4 w-4" />
                Featured Perspective
              </span>

              <div className="mt-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#075B3B]">
                <BrainCircuit className="h-9 w-9" />
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
                AI &amp; Emerging Technologies
              </p>

              <p className="mt-3 text-2xl font-extrabold leading-tight text-[#263C50] sm:text-3xl">
                The next chapter of business is intelligent, connected and
                accountable.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
              <span>AI &amp; Emerging Technologies</span>
              <span className="h-1 w-1 rounded-full bg-[#C6A052]" />
              <span className="flex items-center gap-1 text-[#647586]">
                <Clock3 className="h-3.5 w-3.5" />
                7 min read
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50]">
              AI Agents for Business: Architecture, Guardrails &amp; Real
              Workflows
            </h2>

            <p className="mt-5 text-base leading-8 text-[#526577]">
              A practical guide to designing tool-using AI agents for lead
              qualification, support triage, and operations without losing
              human control.
            </p>

            <Link
              href="/insights/ai-agents-for-business"
              className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#075B3B] transition hover:gap-3"
            >
              Read Full Article
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 — CATEGORIZED INSIGHTS CATALOG (SUMMARIES ONLY) */}
      <InsightsHubCatalog articles={hubInsights} />

      {/* 04 — OPV PERSPECTIVE */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Editorial Standard
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263C50] sm:text-4xl">
              Technology with a Clear Business Purpose.
            </h2>
          </div>

          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <article
                  key={principle.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#075B3B]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-extrabold text-[#263C50]">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#526577]">
                    {principle.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05 — FINAL CTA */}
      <section className="bg-white px-6 pb-12 sm:px-10 sm:pb-14">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5">
          <div className="grid items-center gap-4 sm:gap-5 md:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                <Sparkles className="h-4 w-4" />
                Build What Comes Next
              </p>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl">
                Have an Idea for a Smarter Way to Work?
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#526577]">
                Let&apos;s explore how AI, software and connected digital
                solutions can support your business goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Talk to OPV
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <CalendlyButton
                label="Book 30-Min Call"
                variant="card-outline"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
