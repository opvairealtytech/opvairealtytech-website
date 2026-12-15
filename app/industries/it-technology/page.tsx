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
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";

const PAGE_URL = `${SITE_CONFIG.url}/industries/it-technology`;

export const metadata: Metadata = {
  title: "IT & Technology Industry Solutions | OPV AI Realty Tech",
  description:
    "Custom software engineering, SaaS development, AI automation, cloud DevOps, API integrations and cybersecurity solutions for IT companies and technology businesses.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "IT & Technology Industry Solutions | OPV AI Realty Tech",
    description:
      "Software engineering, SaaS platforms, AI automation and cloud solutions for IT service providers and technology companies.",
    url: PAGE_URL,
    type: "website",
  },
};

const services = [
  {
    icon: Code2,
    title: "Custom Software & SaaS Engineering",
    description:
      "Full-cycle design and engineering for SaaS platforms, B2B web portals and scalable software products.",
  },
  {
    icon: Bot,
    title: "AI Integration & Agents",
    description:
      "Embed generative AI, intelligent assistants, semantic search and automated classification directly into software workflows.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure & DevOps",
    description:
      "Resilient cloud architecture, automated CI/CD pipelines, containerization and performance monitoring.",
  },
  {
    icon: Workflow,
    title: "API & System Integration",
    description:
      "Connect disparate internal applications, third-party SaaS tools, customer portals and reporting pipelines cleanly.",
  },
  {
    icon: Database,
    title: "Data & Analytics Engineering",
    description:
      "Centralized reporting layers, product usage analytics and business intelligence dashboards.",
  },
  {
    icon: ShieldCheck,
    title: "Application Security & QA",
    description:
      "Security reviews, role-based access control architecture and defensive engineering practices.",
  },
];

const benefits = [
  "Accelerate SaaS and software product delivery",
  "Introduce practical AI and workflow automation capabilities",
  "Improve application architecture, performance and reliability",
  "Connect internal tools, APIs and customer-facing systems",
  "Scale engineering capacity aligned with business milestones",
];

const faqs = [
  {
    question: "How does OPV support IT and technology companies?",
    answer:
      "We partner with technology companies, SaaS startups and IT service providers to engineer custom software products, build AI automation features, connect cloud infrastructure and modernize existing platforms.",
  },
  {
    question: "Can OPV work alongside an existing engineering team?",
    answer:
      "Yes. We collaborate smoothly with internal product and engineering teams to deliver dedicated modules, AI capabilities, integrations or standalone applications.",
  },
  {
    question: "What technology capabilities can be combined?",
    answer:
      "Engagements can span custom software engineering, SaaS cloud architecture, AI agent integration, API orchestration, cybersecurity reviews and data intelligence.",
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
          "Software engineering, AI automation, SaaS and cloud solutions for IT and technology businesses.",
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
        <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap gap-2 text-xs text-[#647586]"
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

            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Technology Solutions for
              <span className="mt-2 block text-[#075B3B]">
                IT &amp; Software Companies.
              </span>
            </h1>

            <p className="mt-7 max-w-3xl text-base leading-8 text-[#526577] sm:text-lg">
              OPV AI Realty Tech supports technology businesses, SaaS builders
              and IT service firms with custom software engineering, AI
              integration, scalable cloud infrastructure and workflow automation.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Discuss Your Engineering Goals
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/solutions/software-engineering"
                className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
              >
                Software Engineering
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            Core Capabilities
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            How We Partner With Technology Organizations
          </h2>

          <p className="mt-5 text-base leading-8 text-[#526577]">
            Whether launching a new software platform or enhancing existing cloud
            systems with AI and automation, our engineering capabilities adapt to
            your roadmap.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group rounded-2xl border border-[#E5E9E3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_18px_45px_rgba(38,60,80,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-[#263C50]">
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

      {/* BENEFITS & RELATED SOLUTIONS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 sm:px-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-8 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Key Outcomes
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              Practical Engineering Impact
            </h2>

            <ul className="mt-7 space-y-4">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#075B3B]" />
                  <span className="text-sm leading-7 text-[#526577]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-8 sm:p-10">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Common Questions
            </p>
            <h2 className="mt-4 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              IT &amp; Technology FAQs
            </h2>

            <div className="mt-6 space-y-5">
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
      <section className="bg-white px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-7 py-14 text-center sm:px-14">
          <h2 className="text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            Build Resilient Software &amp;
            <span className="block text-[#075B3B]">AI Systems With OPV.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
            Share your product objectives or technical architecture goals to
            explore how our team can support your roadmap.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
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
