import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CalendlyButton from "../contact/CalendlyButton";

export default function BlogCtaSection() {
  return (
    <section className="bg-white px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-7 py-14 text-center sm:px-14">
        <h2 className="mx-auto max-w-3xl text-3xl font-extrabold text-[#263C50] sm:text-4xl">
          Stay Connected With
          <span className="block text-[#075B3B]">Business Technology</span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
          Discover how AI, software and digital innovation can help shape your
          business journey.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
          >
            Connect With OPV <ArrowRight size={17} />
          </Link>

          <CalendlyButton
            label="Book 30-Min Call"
            variant="card-outline"
          />
        </div>
      </div>
    </section>
  );
}
