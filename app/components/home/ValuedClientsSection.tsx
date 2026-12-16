import Link from "next/link";
import Image from "next/image";
import CalendlyButton from "../contact/CalendlyButton";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Briefcase,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { CLIENT_PARTNERS } from "@/lib/content/clients";

// ==========================================
// VALUED CLIENTS SECTION
// ==========================================

type ValuedClientsSectionProps = {
  compact?: boolean;
  hideHeader?: boolean;
};

const COMPACT_CLIENT_SUMMARIES: Record<number, string> = {
  1: "Responsive real estate web & mobile platform integrated with AARNA GrowthOS CRM and operations automation.",
  2: "AI-powered property discovery portal and Android app with AI calling agents and connected lead management.",
  3: "Property showcase website, brand promotion, and targeted digital lead generation campaigns.",
  4: "Custom website, mobile application, social media management, and SEO, AEO & GEO growth visibility.",
};

export default function ValuedClientsSection({
  compact = false,
  hideHeader = false,
}: ValuedClientsSectionProps) {
  return (
    <section
      id="valued-clients"
      aria-labelledby={hideHeader ? undefined : "valued-clients-heading"}
      className="scroll-mt-24 overflow-hidden border-t border-[#E5E9E3] bg-[#F8F6F0] py-9 text-[#263C50]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        {!hideHeader && (
          <div className="text-center">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Our Valued Clients
              </span>
            </div>

            <h2
              id="valued-clients-heading"
              className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Building Relationships.
              <span className="block text-[#075B3B]">Powering Growth.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
              Meet the businesses and organizations who trust OPV AI Realty Tech
              for their technology solutions, digital transformation and business
              growth initiatives.
            </p>
          </div>
        )}

        {/* CLIENT CARDS GRID */}
        {compact ? (
          <div className={`${hideHeader ? "" : "mt-5 "}mx-auto grid max-w-5xl gap-5 sm:grid-cols-2`}>
            {CLIENT_PARTNERS.map((client) => (
              <article
                key={client.id}
                className="group flex items-start gap-4 rounded-2xl border border-[#E5E9E3] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#075B3B]/30 hover:shadow-md"
              >
                <div className="shrink-0 overflow-hidden rounded-lg border border-[#E5E9E3] bg-[#F8F6F0] p-1.5">
                  <div className="relative h-12 w-24 overflow-hidden rounded-md">
                    <Image
                      src={client.logo}
                      alt={`${client.name} logo`}
                      fill
                      className="object-contain"
                      sizes="96px"
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold leading-snug text-[#263C50]">
                      {client.name}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#075B3B]">
                      {client.industry}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-6 text-[#526577]">
                    {COMPACT_CLIENT_SUMMARIES[client.id] ?? client.projectPreview}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className={`${hideHeader ? "" : "mt-4 "}mx-auto grid max-w-5xl gap-5 md:grid-cols-2`}>
            {CLIENT_PARTNERS.map((client) => (
              <article
                key={client.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg"
              >
                {/* CLIENT HEADER */}
                <div className="border-b border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5">
                  <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      {/* Logo */}
                      <div className="shrink-0 overflow-hidden rounded-lg border border-[#E5E9E3] bg-white p-1.5">
                        <div className="relative h-12 w-24 overflow-hidden rounded-md sm:h-14 sm:w-28">
                          <Image
                            src={client.logo}
                            alt={`${client.name} logo`}
                            fill
                            className="object-contain"
                            sizes="(max-width: 640px) 96px, 112px"
                          />
                        </div>
                      </div>

                      {/* Company Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-2">
                          <h3 className="text-base font-extrabold leading-snug text-[#263C50] sm:text-lg">
                            {client.name}
                          </h3>

                          {/* Featured Badge */}
                          {client.featured && (
                            <span className="rounded-full bg-[#075B3B]/10 px-2.5 py-1 text-[9px] font-bold text-[#075B3B]">
                              Featured
                            </span>
                          )}
                        </div>

                        <div className="mt-1.5 flex flex-wrap gap-2.5 text-[11px] text-[#647586]">
                          <div className="flex items-center gap-1">
                            <Briefcase className="h-3 w-3" />
                            <span>{client.industry}</span>
                          </div>

                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{client.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Visit Website Button */}
                    {client.website ? (
                      <a
                        href={client.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#075B3B]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#075B3B] hover:text-white sm:items-start"
                      >
                        Visit Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        href="/contact"
                        className="group/link inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#075B3B]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#075B3B] hover:text-white sm:items-start"
                      >
                        Discuss Project
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>

                {/* CLIENT CONTENT */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  {/* Company Profile */}
                  <div>
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#647586]">
                      Company Profile
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-[#526577]">
                      {client.profile}
                    </p>
                  </div>

                  {/* Services Delivered */}
                  <div className="mt-3.5 border-t border-[#E5E9E3] pt-3.5">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#647586]">
                      Services Delivered by OPV AI
                    </p>

                    <div className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {client.services.map((service) => (
                        <div
                          key={service}
                          className="flex items-start gap-1.5 text-[11px] leading-4 text-[#526577]"
                        >
                          <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#075B3B]" />
                          <span>{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Preview */}
                  <div className="mt-3.5 rounded-lg border border-[#E5E9E3] bg-[#F8F6F0] p-3.5">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#647586]">
                      Project Preview
                    </p>
                    <p className="mt-1.5 text-xs leading-5 text-[#526577]">
                      {client.projectPreview}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* CTA SECTION */}
        <div className="mt-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {compact ? (
              <Link
                href="/valued-clients"
                className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-1 hover:bg-[#06472F]"
              >
                Explore All Clients
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-1 hover:bg-[#06472F]"
                >
                  Partner With OPV AI
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <CalendlyButton
                  label="Book 30-Min Call"
                  variant="pill-outline"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
