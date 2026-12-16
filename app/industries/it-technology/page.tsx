import type { Metadata } from "next";
import Link from "next/link";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import {
  Monitor,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Cloud,
  Bot,
  Workflow,
  Database,
  ShieldCheck,
  Layers3,
  Cpu,
  GitBranch,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/industries/it-technology`;

export const metadata: Metadata = {
  title: "IT & Technology Industry Solutions",
  description:
    "Custom software engineering, multi-tenant SaaS development, AI/RAG integration, cloud DevOps, API integrations and security engineering for IT companies and software teams.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "IT & Technology Industry Solutions | OPV AI Realty Tech",
    description:
      "Software engineering, SaaS platforms, AI integration and cloud DevOps for IT service providers and technology companies.",
    url: PAGE_URL,
    type: "website",
  },
};

const services = [
  {
    icon: Code2,
    title: "Custom Software & SaaS Engineering",
    description:
      "Full-cycle design and engineering for multi-tenant SaaS platforms, B2B developer/admin portals, and extensible software products.",
  },
  {
    icon: Bot,
    title: "AI Feature & RAG Integration",
    description:
      "Embed tool-using AI agents, semantic document retrieval (RAG), automated ticket triage, and structured extraction into your existing product.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure & CI/CD DevOps",
    description:
      "Resilient cloud architecture, automated CI/CD pipelines, containerized workloads, observability, and cost optimization.",
  },
  {
    icon: Workflow,
    title: "API & Legacy Modernization",
    description:
      "Replace brittle monoliths and manual CSV syncs with typed REST/webhook APIs, idempotent job queues, and clean service boundaries.",
  },
  {
    icon: Database,
    title: "Product Telemetry & Data Pipelines",
    description:
      "Tenant usage analytics, automated ETL pipelines, warehouse modeling, and executive BI dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Application Security & QA",
    description:
      "Role-based access control (RBAC), OWASP-aligned input/API hardening, secrets hygiene, and automated regression test coverage.",
  },
];

const engineeringScenarios = [
  {
    number: "01",
    icon: Layers3,
    title: "Multi-Tenant SaaS Acceleration",
    challenge:
      "Growing B2B SaaS products often run into tenant isolation gaps, slow reporting queries, and manual customer onboarding.",
    solution:
      "We architect strict tenant boundaries, self-serve workspace provisioning, webhook delivery logs, and background worker queues.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "Production AI & Agentic Modules",
    challenge:
      "Prototype LLM demos fail in production due to ungrounded answers, unbounded tool calls, and lack of fallback observability.",
    solution:
      "We implement scoped tool schemas, curated RAG retrieval, confidence-gated human handoff, and request-level audit trails.",
  },
  {
    number: "03",
    icon: GitBranch,
    title: "Internal Tooling & Client Portals",
    challenge:
      "IT service companies lose delivery hours managing client tickets, SLAs, billing milestones, and vendor approvals across spreadsheets.",
    solution:
      "We build unified client portals, CRM/ERP connectors, and automated notification bridges using OPV Connect and modern web stacks.",
  },
];

const deliveryStages = [
  {
    stage: "01",
    title: "Architecture & Scope Audit",
    detail: "Review codebase, database schemas, API bottlenecks, and security boundaries.",
  },
  {
    stage: "02",
    title: "Contract-First Design",
    detail: "Define typed API interfaces, tenant permissions, and acceptance criteria.",
  },
  {
    stage: "03",
    title: "Iterative Sprint Delivery",
    detail: "Ship modular PRs with automated tests, staging previews, and clean docs.",
  },
  {
    stage: "04",
    title: "Hardening & Handover",
    detail: "Verify performance, CI/CD checks, monitoring alerts, and team knowledge transfer.",
  },
];

const benefits = [
  "Accelerate SaaS MVP and enterprise module delivery without sacrificing code quality",
  "Introduce grounded AI agents and RAG search cleanly into existing applications",
  "Eliminate brittle manual integrations with idempotent APIs and webhook pipelines",
  "Strengthen multi-tenant security, RBAC governance, and automated QA checks",
  "Collaborate smoothly alongside your internal product and engineering leads",
];

const faqs = [
  {
    question: "How does OPV support IT and technology companies?",
    answer:
      "We partner with SaaS builders, technology startups, and IT service providers to engineer custom software modules, integrate production AI/RAG features, modernize legacy APIs, and harden cloud infrastructure.",
  },
  {
    question: "Can OPV work alongside an existing engineering team?",
    answer:
      "Yes. We integrate cleanly with your Git workflows, sprint cadence, and architectural standards—owning self-contained modules, AI pipelines, or integrations without creating handoff friction.",
  },
  {
    question: "How do you approach multi-tenancy and application security?",
    answer:
      "We enforce explicit tenant scoping at the API and data layers, validate all external inputs server-side, protect webhooks with signatures, and follow least-privilege IAM principles.",
  },
  {
    question: "Can we integrate OPV Connect CPaaS into our SaaS product?",
    answer:
      "Yes. Software teams can integrate OPV Connect APIs and webhooks to power multi-tenant WhatsApp notifications, Smart OTP authentication fallback, SMS alerts, and delivery reporting.",
  },
];

export default function ITTechnologyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        name: "IT & Technology Industry Solutions",
        url: PAGE_URL,
        description:
          "Software engineering, AI integration, SaaS architecture, and cloud DevOps for IT and technology businesses.",
      },
      buildBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Industries", item: "/industries" },
        { name: "IT & Technology", item: PAGE_URL },
      ]),
      buildFaqSchema(faqs),
    ],
  };

  return (
    <main className="bg-white text-[#263C50]">
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-[#075B3B]">
              Industries
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              IT &amp; Technology
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
              <Monitor className="h-4 w-4" />
              IT &amp; Technology Sector
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Engineering Depth for
              <span className="mt-2 block text-[#075B3B]">
                IT &amp; Software Companies.
              </span>
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[#526577] sm:text-lg">
              OPV AI Realty Tech partners with SaaS founders, software product
              teams, and IT service firms to build multi-tenant platforms,
              integrate production AI/RAG workflows, modernize APIs, and scale
              cloud infrastructure.
            </p>

            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Discuss Your Engineering Roadmap
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/solutions/software-engineering"
                className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
              >
                Software Engineering Practice
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            Core Capabilities
          </p>
          <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            How We Partner With Technology Organizations
          </h2>
          <p className="mt-5 text-base leading-8 text-[#526577]">
            From greenfield SaaS platforms to embedding grounded AI agents and
            hardening legacy APIs, our engineering capabilities adapt cleanly to
            your architecture.
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_18px_45px_rgba(38,60,80,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-[#263C50]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* ENGINEERING SCENARIOS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Delivery Scenarios
            </p>
            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Where Our Engineering Teams Add Immediate Leverage
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:gap-5 lg:grid-cols-3">
            {engineeringScenarios.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-extrabold text-[#C6A052]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#263C50]">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#647586]">
                    Common Bottleneck
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#526577]">
                    {item.challenge}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                    Engineering Approach
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#526577]">
                    {item.solution}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* COLLABORATION WORKFLOW */}
      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            How We Collaborate
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            Structured Technical Execution
          </h2>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {deliveryStages.map((step) => (
            <div
              key={step.stage}
              className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
            >
              <span className="text-xs font-extrabold text-[#C6A052]">
                STAGE {step.stage}
              </span>
              <h3 className="mt-3 text-base font-extrabold text-[#263C50]">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#526577]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS & FAQS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Key Outcomes
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              Practical Engineering Impact
            </h2>

            <ul className="mt-4 space-y-4">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#075B3B]" />
                  <span className="text-sm leading-7 text-[#526577]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#E5E9E3] pt-6">
              <Link
                href="/solutions/saas-cloud-devops"
                className="rounded-full border border-[#E5E9E3] px-4 py-2 text-xs font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
              >
                SaaS &amp; Cloud DevOps
              </Link>
              <Link
                href="/solutions/ai-intelligent-automation"
                className="rounded-full border border-[#E5E9E3] px-4 py-2 text-xs font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
              >
                AI &amp; Agents
              </Link>
              <Link
                href="/solutions/cybersecurity-it-solutions"
                className="rounded-full border border-[#E5E9E3] px-4 py-2 text-xs font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
              >
                Cybersecurity
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Common Questions
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              IT &amp; Technology FAQs
            </h2>

            <div className="mt-4 space-y-3">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="border-b border-[#E5E9E3] pb-5 last:border-b-0 last:pb-0"
                >
                  <h3 className="text-sm font-extrabold text-[#263C50]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#526577]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-5 py-7 text-center sm:px-8">
          <h2 className="text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            Build Resilient Software &amp;
            <span className="block text-[#075B3B]">AI Systems With OPV.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
            Share your product objectives or technical architecture goals to
            explore how our team can support your roadmap.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Connect With Our Team
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="card-outline"
            />

            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-8 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
            >
              All Industries
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
