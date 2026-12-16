import Link from "next/link";
import { ArrowUpRight, Globe2, ShieldCheck, UserCheck } from "lucide-react";

const leaders = [
  {
    name: "Dr. Arjun Kommalapati",
    role: "Founder, Chairman & Managing Director",
    focus:
      "Leads corporate strategy, PropTech vision, enterprise partnerships, and multi-industry AI product direction.",
  },
  {
    name: "Sandhya Rani Kommalapati",
    role: "Co-Founder & Chief Executive Officer",
    focus:
      "Oversees operations, client delivery governance, organizational execution, and platform growth initiatives.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-[#E5E9E3] bg-white py-9 text-[#263C50]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-4 sm:gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-[#F8F6F0] px-4 py-2">
              <Globe2 className="h-4 w-4 text-[#075B3B]" />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                About OPV AI Realty Tech &amp; Leadership
              </span>
            </div>

            <h2
              id="about-heading"
              className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
            >
              Enterprise Technology.
              <span className="block text-[#075B3B]">
                Accountable Leadership.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#526577] sm:text-base">
              <strong className="font-semibold text-[#263C50]">
                OPV AI Realty Tech Private Limited
              </strong>{" "}
              is a Hyderabad-based AI, software engineering, and business growth
              company. With deep operational roots in real estate technology
              through platforms like Open Plots &amp; Villas and AARNA GrowthOS,
              we help organizations across industries build connected, scalable
              digital systems.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#526577]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-[#075B3B]" />
                Madhapur, Hyderabad &bull; Serving India &amp; Global Teams
              </span>
            </div>

            <div className="mt-5">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-0.5 hover:bg-[#06472F]"
              >
                Read Our Story, Mission &amp; Leadership
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>

          {/* LEADERSHIP SUMMARY */}
          <div className="space-y-4">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5 transition hover:border-[#075B3B]/30"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#075B3B]/15 bg-white text-[#075B3B]">
                    <UserCheck className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-[#263C50]">
                      {leader.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                      {leader.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-6 text-[#526577]">
                      {leader.focus}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
