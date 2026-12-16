import { CheckCircle2 } from "lucide-react";

export type IndustryWorkflowItem = {
  number: string;
  title: string;
  challenge: string;
  implementation: string;
  capabilities: string[];
};

type IndustryWorkflowExamplesProps = {
  eyebrow?: string;
  heading: string;
  subheading: string;
  workflows: IndustryWorkflowItem[];
};

export default function IndustryWorkflowExamples({
  eyebrow = "Sector-Specific Workflows",
  heading,
  subheading,
  workflows,
}: IndustryWorkflowExamplesProps) {
  return (
    <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-8">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            {eyebrow}
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#263C50] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#526577] sm:text-base">
            {subheading}
          </p>
        </div>

        <div className="mt-5 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {workflows.map((wf) => (
            <article
              key={wf.number}
              className="flex flex-col rounded-2xl border border-[#E5E9E3] bg-white p-5 shadow-xs transition hover:border-[#075B3B]/30 hover:shadow-md"
            >
              <span className="text-xs font-extrabold tracking-wider text-[#C6A052]">
                {wf.number}
              </span>
              <h3 className="mt-3 text-xl font-extrabold text-[#263C50]">
                {wf.title}
              </h3>

              <div className="mt-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#647586]">
                  Operational Bottleneck
                </p>
                <p className="mt-1 text-sm leading-6 text-[#526577]">
                  {wf.challenge}
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#075B3B]">
                  Implemented Workflow
                </p>
                <p className="mt-1 text-sm leading-6 text-[#526577]">
                  {wf.implementation}
                </p>
              </div>

              <div className="mt-auto space-y-2 border-t border-[#E5E9E3] pt-4">
                {wf.capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#075B3B]" />
                    <span className="text-xs leading-5 text-[#526577]">
                      {cap}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
