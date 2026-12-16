import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Layers3,
  ShieldCheck,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const differentiators = [
  {
    number: "01",
    icon: Layers3,
    title: "Connected Systems, Not Siloed Tools",
    description:
      "We unify websites, mobile apps, CRM, ERP, CPaaS messaging, and analytics into one operational flow so data never gets trapped in spreadsheets.",
  },
  {
    number: "02",
    icon: Bot,
    title: "Practical AI With Human Accountability",
    description:
      "Our AI agents, voice workflows, and RAG assistants are built around specific operational bottlenecks with clear escalation and oversight.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Enterprise Engineering & Proven Platforms",
    description:
      "Backed by live production platforms like Open Plots & Villas and AARNA GrowthOS, we ship maintainable architectures designed for scale.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Built-In Growth & Brand Visibility",
    description:
      "Technology and market growth work together—combining technical SEO, AEO, GEO, and executive brand strategy from launch day.",
  },
];

export default function BusinessOutcomes() {
  return (
    <section
      id="why-opv"
      aria-labelledby="why-opv-heading"
      className="scroll-mt-24 overflow-hidden border-t border-[#E5E9E3] bg-white py-8"
    >
      <div id="business-outcomes" className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Why OPV AI Realty Tech
              </span>
            </div>

            <h2
              id="why-opv-heading"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Built for Outcomes.
              <span className="block text-[#075B3B]">
                Engineered for Longevity.
              </span>
            </h2>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-[#075B3B] hover:underline"
          >
            Discuss Your Architecture
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.number}
                className="group flex flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0]/50 p-4 sm:p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#075B3B] shadow-xs transition group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-extrabold tracking-wider text-[#C6A052]">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-extrabold leading-snug text-[#263C50]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-xs leading-6 text-[#526577]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
