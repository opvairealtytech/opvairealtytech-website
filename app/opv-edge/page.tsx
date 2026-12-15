import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import {
  ArrowRight,
  Briefcase,
  MapPin,
  ExternalLink,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { CLIENT_PARTNERS } from "@/lib/content/clients";

export const metadata: Metadata = {
  title: "OPV Edge | Our Work & Client Success",
  description: "Discover OPV AI Realty Tech's real projects, real clients, and real results. Explore our valued clients, success stories, and product case studies.",
  openGraph: {
    title: "OPV Edge | Our Work & Client Success",
    description: "Discover OPV AI Realty Tech's real projects, real clients, and real results. Explore our valued clients, success stories, and product case studies.",
    url: `${SITE_CONFIG.url}/opv-edge`,
  },
};

const edgeLinks = [
  {
    title: "Our Valued Clients",
    description: "Businesses who trust OPV AI Realty Tech",
    href: "/valued-clients",
    icon: Briefcase,
    stats: `${CLIENT_PARTNERS.length}+ Clients`,
  },
  {
    title: "Client Success Stories",
    description: "Real-world impact and results",
    href: "/case-studies",
    icon: CheckCircle2,
    stats: "Proven Results",
  },
  {
    title: "Product Case Studies",
    description: "Technology initiatives and platforms",
    href: "/products",
    icon: Sparkles,
    stats: "Innovation",
  },
];

export default function OpvEdgePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-[#E5E9E3] bg-[#F8F6F0] py-20 text-[#263C50] sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                OPV Edge & Client Success
              </span>
            </div>

            <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
              Real Projects.
              <span className="block text-[#075B3B]">Real Clients.</span>
              <span className="block">Real Results.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
              Explore OPV AI Realty Tech's portfolio of successful technology
              implementations, digital transformations, and business growth
              initiatives across industries.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 rounded-full border border-[#075B3B]/20 bg-white px-5 py-3">
                <CheckCircle2 className="h-5 w-5 text-[#075B3B]" />
                <span className="text-sm font-bold text-[#263C50]">
                  {CLIENT_PARTNERS.length}+ Trusted Clients
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#075B3B]/20 bg-white px-5 py-3">
                <Briefcase className="h-5 w-5 text-[#075B3B]" />
                <span className="text-sm font-bold text-[#263C50]">
                  10+ Industries Served
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDGE LINKS GRID */}
      <section className="py-16 text-[#263C50] sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {edgeLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-8 transition-all duration-300 hover:border-[#075B3B]/30 hover:bg-white hover:shadow-lg"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#075B3B]/10 text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                  <link.icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-[#263C50] group-hover:text-[#075B3B]">
                  {link.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {link.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#075B3B]">
                    {link.stats}
                  </span>
                  <ArrowRight className="h-5 w-5 text-[#526577] transition group-hover:translate-x-1 group-hover:text-[#075B3B]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-16 text-[#263C50] sm:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="rounded-2xl border border-[#075B3B]/20 bg-white p-8 text-center sm:p-12">
            <h2 className="text-2xl font-extrabold text-[#263C50] sm:text-3xl">
              Ready to Join Our Success Stories?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#526577]">
              Let's discuss how OPV AI Realty Tech can help transform your business
              with innovative technology solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Start Your Project
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                href={`tel:${SITE_CONFIG.phoneDigits}`}
                className="inline-flex items-center gap-3 rounded-full border border-[#075B3B]/20 bg-white px-8 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
              >
                Call Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
