import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "../components/shared/JsonLd";
import ValuedClientsSection from "../components/home/ValuedClientsSection";

const PAGE_URL = `${SITE_CONFIG.url}/valued-clients`;

export const metadata: Metadata = {
  title: "Our Valued Clients",
  description:
    "Meet the businesses and organizations who trust OPV AI Realty Tech for their technology solutions, digital transformation and business growth initiatives.",
  alternates: {
    canonical: "/valued-clients",
  },
  openGraph: {
    title: "Our Valued Clients | OPV AI Realty Tech",
    description:
      "Meet the businesses and organizations who trust OPV AI Realty Tech for their technology solutions, digital transformation and business growth initiatives.",
    url: PAGE_URL,
  },
};

const valuedClientsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Our Valued Clients | OPV AI Realty Tech",
      description:
        "Organizations partnering with OPV AI Realty Tech across real estate technology, CRM systems, mobile apps, and digital growth.",
      isPartOf: {
        "@id": `${SITE_CONFIG.url}/#website`,
      },
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
    },
    buildBreadcrumbSchema(
      [
        { name: "Home", item: "/" },
        { name: "Valued Clients", item: "/valued-clients" },
      ],
      `${PAGE_URL}#breadcrumb`
    ),
  ],
};

export default function ValuedClientsPage() {
  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={valuedClientsSchema} />

      {/* HERO */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Valued Clients
            </span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Our Valued Clients
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
              Building Relationships.
              <span className="block text-[#075B3B]">Powering Growth.</span>
            </h1>

            <p className="mt-4 text-base leading-8 text-[#526577] sm:text-lg">
              Explore full client profiles, services delivered, and project
              previews across the businesses partnering with OPV AI Realty Tech.
            </p>

            <div className="mt-5 flex flex-wrap gap-4">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Explore Technical Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ValuedClientsSection hideHeader />
    </main>
  );
}
