import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";
import { insights } from "@/lib/content/articles";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import ArticlePageFallback from "@/app/components/shared/ArticlePageFallback";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/insights/${slug}`,
    },
    openGraph: {
      title: `${article.title} | OPV AI Realty Tech`,
      description: article.description,
      url: `/insights/${slug}`,
      type: "article",
    },
  };
}

async function InsightDetailContent({ params }: Props) {
  const { slug } = await params;
  const article = insights.find((item) => item.slug === slug);
  if (!article) notFound();

  const pageUrl = `${SITE_CONFIG.url}/insights/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: article.title,
        description: article.description,
        articleSection: article.category,
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        author: {
          "@type": "Organization",
          name: article.author,
          url: SITE_CONFIG.url,
        },
        url: pageUrl,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": pageUrl,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", item: "/" },
          { name: "Insights", item: "/insights" },
          { name: article.title, item: `/insights/${slug}` },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={schema} />
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <Link href="/insights" className="hover:text-[#075B3B]">
              Insights
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              {article.title}
            </span>
          </nav>

          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#075B3B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
            <BookOpen className="h-3.5 w-3.5" />
            {article.category ?? "OPV Technology Perspective"}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-base leading-8 text-[#526577] sm:text-lg">
            {article.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#647586]">
            <span>By {article.author}</span>
            <span>&bull;</span>
            <time dateTime={article.publishedDate}>{article.publishedDate}</time>
            <span>&bull;</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 px-6 py-8 text-base leading-8 text-[#526577] sm:px-10">
        {article.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {article.points && article.points.length > 0 && (
          <div className="grid gap-5 pt-4 sm:grid-cols-2">
            {article.points.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5 shadow-xs"
              >
                <h2 className="text-lg font-extrabold text-[#263C50]">
                  {point.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {article.takeaway && (
          <div className="rounded-2xl border border-[#E5E9E3] border-l-4 border-l-[#C6A052] bg-[#F8F6F0] p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#075B3B]">
              Key Takeaway
            </p>
            <p className="mt-3 text-sm leading-7 text-[#526577]">
              {article.takeaway}
            </p>
          </div>
        )}

        <div className="mt-5 rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5 sm:flex sm:items-center sm:justify-between sm:gap-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Turn Ideas Into Execution
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-[#263C50]">
              Ready to discuss your technology roadmap?
            </h2>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-0 sm:shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Talk to OPV
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="card-outline"
              className="px-5! py-3.5!"
            />
          </div>
        </div>
      </article>
    </main>
  );
}

export default function InsightDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticlePageFallback />}>
      <InsightDetailContent params={params} />
    </Suspense>
  );
}
