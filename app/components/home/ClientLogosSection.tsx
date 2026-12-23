"use client";

import { Building2 } from "lucide-react";
import Image from "next/image";
import { CLIENT_PARTNERS } from "@/lib/content/clients";

const MARQUEE_TRACKS = ["first", "second", "third"] as const;

type MarqueeLogo = {
  id: string | number;
  name: string;
  logo: string;
  website?: string;
};

const SCROLLING_LOGOS: readonly MarqueeLogo[] = [
  ...CLIENT_PARTNERS.map((client) => ({
    id: client.id,
    name: client.name,
    logo: client.logo,
    website: client.website,
  })),
  {
    id: "rw-partner",
    name: "RW Studio & Media Partner",
    logo: "/clients/rw-partner.png",
  },
];

// ==========================================
// CLIENT LOGOS SECTION
// ==========================================

export default function ClientLogosSection() {
  return (
    <section
      id="trusted-by"
      aria-labelledby="trusted-by-heading"
      className="overflow-hidden bg-white py-6 text-[#263C50] sm:py-8"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION HEADER */}
        <div className="text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
            <Building2 className="h-4 w-4 text-[#075B3B]" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Trusted Partnerships
            </span>
          </div>

          <h2
            id="trusted-by-heading"
            className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-3xl"
          >
            Trusted by Businesses
            <span className="block text-[#075B3B]">Across Industries.</span>
          </h2>
        </div>

        {/* CLIENT LOGOS STRIP */}
        <div className="relative mt-5">
          {/* Gradient Overlays */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white to-transparent" />

          {/* Scrolling Container */}
          <div className="marquee-wrapper flex overflow-hidden">
            {MARQUEE_TRACKS.map((track, trackIndex) => (
              <div
                key={track}
                aria-hidden={trackIndex > 0}
                className="marquee-track flex shrink-0 animate-scroll-left items-center gap-12 pr-12"
              >
                {SCROLLING_LOGOS.map((client) => {
                  const cardClass =
                    "group flex h-24 w-52 shrink-0 items-center justify-center rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 transition hover:border-[#075B3B]/30 hover:shadow-lg";
                  const logoContent = (
                    <div className="relative h-full w-full overflow-hidden rounded-lg">
                      <Image
                        src={client.logo}
                        alt={`${client.name} logo`}
                        fill
                        className="object-contain transition duration-300 group-hover:scale-105"
                        sizes="208px"
                      />
                    </div>
                  );

                  if (!client.website) {
                    return (
                      <div
                        key={`${track}-${client.id}`}
                        className={cardClass}
                        aria-label={client.name}
                      >
                        {logoContent}
                      </div>
                    );
                  }

                  return (
                    <a
                      key={`${track}-${client.id}`}
                      href={client.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={trackIndex > 0 ? -1 : undefined}
                      className={cardClass}
                      aria-label={`Visit ${client.name}`}
                    >
                      {logoContent}
                    </a>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-100%);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 30s linear infinite;
        }

        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
