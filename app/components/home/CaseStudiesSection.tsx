import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const featuredProjects = [
  {
    number: "01",
    ownership: "OPV Product Platform",
    category: "PROPTECH & AI DISCOVERY",
    title: "Open Plots & Villas",
    client: "OPV Flagship Platform",
    subtitle: "AI-Powered Property Discovery Web & Android App",
    description:
      "Full-stack property discovery portal and Android application connecting buyers, sellers, builders, and promoters with location search and AI calling workflows.",
    image: "/images/opv-website-preview.png",
    imageAlt: "Open Plots and Villas property discovery web platform preview",
    status: "Live Platform",
    highlights: [
      "Location-based plot, villa & land discovery",
      "AI calling & lead qualification integration",
      "Live web portal and Android mobile app",
    ],
    href: "https://www.openplotsandvillas.com",
    external: true,
    ctaLabel: "Visit Live Platform",
  },
  {
    number: "02",
    ownership: "Client Implementation",
    category: "ENTERPRISE CRM & GROWTHOS",
    title: "AARNA GrowthOS",
    client: "Aarna Infra Developers",
    subtitle: "Integrated Real Estate CRM & Operations Suite",
    description:
      "Centralized real estate CRM unifying enquiry pipelines, site-visit scheduling, sales workflows, channel partner coordination, and management reporting.",
    image: "/images/aarna-crm-preview.png",
    imageAlt: "AARNA GrowthOS real estate CRM dashboard preview",
    status: "Implemented & Deployed",
    highlights: [
      "Leads, site visits, sales & payment modules",
      "Channel partner portal & commission tracking",
      "Automated follow-ups & executive dashboards",
    ],
    href: "https://www.aarnainfradevelopers.in/",
    external: true,
    ctaLabel: "Explore AARNA GrowthOS",
  },
  {
    number: "03",
    ownership: "Client Implementation",
    category: "WEB PLATFORM & DIGITAL GROWTH",
    title: "Aarna Infra Developers",
    client: "Aarna Infra Developers",
    subtitle: "Property Discovery Website & Lead Pipeline",
    description:
      "Responsive real estate web experience built around residential plots, villas, and farmlands in Hyderabad with direct CRM lead capture and search visibility.",
    image: "/images/aarna-infra-preview.png",
    imageAlt: "Aarna Infra Developers property discovery website preview",
    status: "Live Client Website",
    highlights: [
      "Project & location discovery architecture",
      "Direct CRM enquiry routing & automation",
      "SEO-structured property landing pages",
    ],
    href: "https://www.aarnainfradevelopers.com/",
    external: true,
    ctaLabel: "Visit Client Website",
  },
];

export default function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="scroll-mt-24 overflow-hidden bg-white py-9 text-[#263C50]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                OPV Edge &mdash; Featured Projects
              </span>
            </div>

            <h2
              id="case-studies-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Featured Projects &amp;
              <span className="block text-[#075B3B]">Client Success.</span>
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#526577] sm:text-base">
              Explore live platforms built by OPV AI Realty Tech alongside
              deployed client systems across real estate discovery, CRM
              operations, and digital growth.
            </p>
          </div>

          <Link
            href="/case-studies"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#075B3B]/25 bg-white px-6 py-3.5 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
          >
            Explore All Case Studies
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        {/* 3 FEATURED PROJECT CARDS */}
        <div className="mt-4 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0]/60 shadow-[0_10px_35px_rgba(38,60,80,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:bg-white hover:shadow-[0_20px_55px_rgba(38,60,80,0.10)]"
            >
              {/* PROJECT PREVIEW IMAGE */}
              <div className="border-b border-[#E5E9E3] bg-[#F1F5F0] p-4">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#647586]">
                    OPV / {project.number}
                  </span>
                  <span className="rounded-full border border-[#075B3B]/20 bg-white px-3 py-1 text-[10px] font-bold text-[#075B3B]">
                    {project.ownership}
                  </span>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-xl border border-[#E5E9E3] bg-white shadow-xs">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    className="object-contain p-1 transition duration-500 group-hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>

              {/* PROJECT CONTENT */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[9px] font-extrabold tracking-[0.16em] text-[#075B3B]">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-[#E5E9E3] bg-white px-2.5 py-1 text-[9px] font-bold text-[#526577]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-[#263C50]">
                  {project.title}
                </h3>

                <p className="mt-1 text-xs font-semibold text-[#075B3B]">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-xs leading-6 text-[#526577]">
                  {project.description}
                </p>

                <div className="mt-4 space-y-2 border-t border-[#E5E9E3] pt-4">
                  {project.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#075B3B]" />
                      <span className="text-xs leading-5 text-[#526577]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 flex items-center gap-3">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-4 py-3 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#075B3B] hover:text-white"
                  >
                    {project.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <Link
                    href="/case-studies"
                    className="inline-flex items-center justify-center gap-1 rounded-xl px-3 py-3 text-xs font-bold text-[#263C50] transition hover:text-[#075B3B]"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
