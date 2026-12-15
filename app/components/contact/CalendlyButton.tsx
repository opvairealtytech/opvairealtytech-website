import { ArrowUpRight, Calendar } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export type CalendlyButtonVariant =
  | "pill-outline"
  | "card-outline"
  | "dark-surface"
  | "nav"
  | "emerald"
  | "gold";

type CalendlyButtonProps = {
  label?: string;
  variant?: CalendlyButtonVariant;
  className?: string;
  showExternalArrow?: boolean;
};

const variantClasses: Record<CalendlyButtonVariant, string> = {
  "pill-outline":
    "inline-flex items-center justify-center gap-2.5 rounded-full border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:-translate-y-0.5 hover:border-[#075B3B] hover:bg-[#F0F6F1]",
  "card-outline":
    "inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]",
  "dark-surface":
    "inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20",
  nav:
    "inline-flex shrink-0 items-center gap-2 rounded-full border border-[#075B3B]/20 bg-[#F8F6F0] px-4 py-2.5 text-[13px] font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]",
  emerald:
    "inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]",
  gold:
    "inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]",
};

export default function CalendlyButton({
  label = "Book 30-Min Call",
  variant = "card-outline",
  className = "",
  showExternalArrow = true,
}: CalendlyButtonProps) {
  return (
    <a
      href={SITE_CONFIG.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={`${label} on Calendly (${SITE_CONFIG.consultationHours})`}
      className={`${variantClasses[variant]} ${className}`.trim()}
    >
      <Calendar className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      {showExternalArrow && <ArrowUpRight className="h-4 w-4 shrink-0" />}
    </a>
  );
}
