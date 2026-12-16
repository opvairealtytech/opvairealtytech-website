import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

export type SolutionProofCard = {
  number: string;
  badge?: string;
  title: string;
  description: string;
  points: string[];
};

export type SolutionShowcasePreview = {
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
};

type SolutionProofSectionProps = {
  eyebrow: string;
  heading: string;
  subheading: string;
  cards: SolutionProofCard[];
  previews?: SolutionShowcasePreview[];
};

export default function SolutionProofSection({
  eyebrow,
  heading,
  subheading,
  cards,
  previews,
}: SolutionProofSectionProps) {
  return (
    <section className="border-t border-[#E5E9E3] bg-white py-8">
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

        {previews && previews.length > 0 && (
          <div
            className={`mt-4 grid gap-4 sm:gap-5 ${
              previews.length === 1
                ? "lg:grid-cols-1"
                : previews.length === 2
                  ? "lg:grid-cols-2"
                  : "lg:grid-cols-3"
            }`}
          >
            {previews.map((preview) => (
              <article
                key={preview.title}
                className={`overflow-hidden rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] ${
                  previews.length === 1 ? "grid items-center lg:grid-cols-2" : "flex flex-col"
                }`}
              >
                <div className="border-b border-[#E5E9E3] bg-[#F1F5F0] p-4 lg:border-b-0">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white shadow-xs">
                    <Image
                      src={preview.image}
                      alt={preview.imageAlt}
                      fill
                      className="object-contain p-1"
                      sizes={
                        previews.length === 1
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 100vw, 33vw"
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
                    {preview.tag}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[#263C50]">
                    {preview.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-[#526577]">
                    {preview.description}
                  </p>
                  <div className="mt-4">
                    {preview.external ? (
                      <a
                        href={preview.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#075B3B] hover:underline"
                      >
                        {preview.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link
                        href={preview.ctaHref}
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#075B3B] hover:underline"
                      >
                        {preview.ctaLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-4 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {cards.map((card) => (
            <article
              key={card.number}
              className="flex flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0]/65 p-5 transition hover:border-[#075B3B]/30 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-wider text-[#C6A052]">
                  {card.number}
                </span>
                {card.badge && (
                  <span className="rounded-full border border-[#075B3B]/20 bg-white px-2.5 py-1 text-[10px] font-bold text-[#075B3B]">
                    {card.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-[#263C50]">
                {card.title}
              </h3>

              <p className="mt-2.5 text-sm leading-6 text-[#526577]">
                {card.description}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#E5E9E3] pt-4">
                {card.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#075B3B]" />
                    <span className="text-xs leading-5 text-[#526577]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
