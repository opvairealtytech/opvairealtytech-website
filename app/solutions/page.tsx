import type { Metadata } from "next";
import Link from "next/link";
import {
  BrainCircuit,
  BriefcaseBusiness,
  Cloud,
  Code2,
  Database,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { CORE_SOLUTIONS } from "@/lib/content/navigation";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "../components/shared/JsonLd";
import CalendlyButton from "../components/contact/CalendlyButton";

export const metadata: Metadata = {
  title: {
    absolute: "Business Technology Solutions | OPV AI Realty Tech",
  },
  description:
    "Explore AI, software engineering, SaaS, CRM, ERP, cloud, cybersecurity, OPV Connect, Brand Strategy and digital growth solutions.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Business Technology Solutions | OPV AI Realty Tech",
    description:
      "Technology solutions designed to help businesses innovate, automate and scale across software, AI, cloud and communication.",
    url: "/solutions",
    type: "website",
  },
};

const iconMap: Record<string, LucideIcon> = {
  "ai-intelligent-automation": BrainCircuit,
  "software-engineering": Code2,
  "saas-cloud-devops": Cloud,
  "crm-erp-business-systems": BriefcaseBusiness,
  "data-business-intelligence": Database,
  "web-mobile-experiences": Smartphone,
  "cybersecurity-it-solutions": ShieldCheck,
  "digital-growth-marketing": TrendingUp,
  "opv-connect": MessageCircle,
  "exclusive-branding": Sparkles,
};

export default function SolutionsPage() {
  const pageUrl = `${SITE_CONFIG.url}/solutions`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Business Technology Solutions | OPV AI Realty Tech",
        description:
          "Explore AI, software engineering, SaaS, CRM, cloud, cybersecurity, OPV Connect, Brand Strategy and digital growth solutions.",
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
          { name: "Solutions", item: "/solutions" },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen bg-[#F8F6F0] px-4 py-14 text-[#263C50] sm:px-6 sm:py-20">
      <JsonLd data={schema} />
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap justify-center gap-2 text-xs text-[#647586]"
        >
          <Link href="/" className="hover:text-[#075B3B]">
            Home
          </Link>
          <span>/</span>
          <span aria-current="page" className="font-semibold text-[#075B3B]">
            Solutions
          </span>
        </nav>

        <header className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#075B3B]">
            OPV AI Realty Tech
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            One Technology Partner. Ten Core Capabilities.
          </h1>
          <p className="mt-4 text-sm leading-6 text-[#526577] sm:text-base">
            Structured across Technology &amp; Intelligence, Communication &amp;
            Connectivity, and Branding &amp; Business Growth to help enterprises
            build, automate, connect, promote, and scale.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[
              "Division I • Technology & Intelligence",
              "Division II • Communication & Connectivity",
              "Division III • Branding & Business Growth",
            ].map((division) => (
              <span
                key={division}
                className="rounded-full border border-[#E5E9E3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#263C50]"
              >
                {division}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-10 grid auto-rows-fr grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CORE_SOLUTIONS.map((solution) => {
            const Icon = iconMap[solution.id] ?? Sparkles;

            return (
              <Link
                key={solution.id}
                href={solution.href}
                className="group flex min-w-0 flex-col rounded-xl border border-[#E5E9E3] bg-white p-4 shadow-[0_8px_25px_rgba(38,60,80,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#C6A052] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B3B]"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#075B3B]/10 text-[#075B3B] transition-colors group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon aria-hidden="true" size={19} />
                  </span>
                  <span className="truncate rounded-full bg-[#F8F6F0] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#075B3B]">
                    {solution.division.split(" ")[0]}
                  </span>
                </div>
                <h2 className="text-sm font-bold leading-5 text-[#263C50] group-hover:text-[#075B3B]">
                  {solution.shortTitle}
                </h2>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#526577]">
                  {solution.description}
                </p>
                <span className="mt-auto pt-3 text-xs font-semibold text-[#075B3B]">
                  Explore Solution <span aria-hidden="true">→</span>
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-14 rounded-3xl border border-[#E5E9E3] bg-white px-6 py-10 text-center shadow-[0_8px_25px_rgba(38,60,80,0.035)] sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#075B3B]">
            Ready to Start Your Project?
          </p>
          <h2 className="mt-3 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
            Let&apos;s Discuss the Right Solution for Your Business
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#526577]">
            Connect with our team or schedule a {SITE_CONFIG.consultationSlotLabel.toLowerCase()} (
            {SITE_CONFIG.consultationHours}).
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Contact Our Team <span aria-hidden="true">→</span>
            </Link>
            <CalendlyButton
              label="Book 30-Min Call"
              variant="card-outline"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
