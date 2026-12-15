"use client";

import { ArrowUpRight, Calendar, Clock3 } from "lucide-react";
import { SITE_CONFIG, getCalendlyEmbedUrl } from "@/lib/site";

type CalendlyEmbedProps = {
  compact?: boolean;
};

export default function CalendlyEmbed({ compact = false }: CalendlyEmbedProps) {
  const embedUrl = getCalendlyEmbedUrl();

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E9E3] bg-[#F8F6F0] px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
            <Calendar className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-extrabold text-[#263C50]">
              Schedule a 30-Minute Consultation
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#526577]">
              <Clock3 className="h-3.5 w-3.5 shrink-0 text-[#075B3B]" />
              {SITE_CONFIG.consultationHours}
            </p>
          </div>
        </div>

        <a
          href={SITE_CONFIG.calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#075B3B]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
        >
          Open Calendly
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <iframe
        src={embedUrl}
        title="Schedule a 30-Minute Consultation with OPV AI Realty Tech"
        loading="lazy"
        className={`w-full border-0 bg-white ${
          compact ? "h-[560px]" : "h-[660px]"
        }`}
      />
    </div>
  );
}
