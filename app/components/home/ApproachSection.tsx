import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  Lightbulb,
  PenTool,
  Code2,
  PlugZap,
  Workflow,
  BarChart3,
  Rocket,
  Sparkles,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    summary: "Map business model, bottlenecks, and measurable goals.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategize",
    summary: "Define architecture, AI fit, and phased delivery roadmap.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "Design",
    summary: "Craft accessible UI/UX and scalable system schemas.",
  },
  {
    number: "04",
    icon: Code2,
    title: "Develop",
    summary: "Build web, mobile, SaaS, CRM, and AI components cleanly.",
  },
  {
    number: "05",
    icon: PlugZap,
    title: "Integrate",
    summary: "Connect APIs, payment gateways, CPaaS, and ERPs.",
  },
  {
    number: "06",
    icon: Workflow,
    title: "Automate",
    summary: "Deploy AI agents and workflow rules with clear oversight.",
  },
  {
    number: "07",
    icon: BarChart3,
    title: "Optimize",
    summary: "Track analytics, speed, and operational conversion metrics.",
  },
  {
    number: "08",
    icon: Rocket,
    title: "Scale",
    summary: "Expand cloud capacity, security posture, and capabilities.",
  },
];

export default function ApproachSection() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="scroll-mt-24 overflow-hidden bg-[#F8F6F0] py-9 text-[#263C50]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
              <Sparkles className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Technology Delivery Approach
              </span>
            </div>

            <h2
              id="approach-heading"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Eight Stages.
              <span className="block text-[#075B3B]">
                One Connected Delivery.
              </span>
            </h2>
          </div>

          <Link
            href="/approach"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#075B3B]/25 bg-white px-6 py-3.5 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
          >
            Explore Full Methodology
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>

        {/* COMPACT 8-STAGE FRAMEWORK */}
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30 hover:shadow-sm"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-extrabold text-[#C6A052]">
                      {step.number}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#263C50]">
                      {step.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-xs leading-5 text-[#526577]">
                    {step.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
