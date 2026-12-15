import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import {
  blogArticles,
  getBlogCategoryHref,
} from "@/lib/content/blog";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import ArticlePageFallback from "@/app/components/shared/ArticlePageFallback";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${article.title} | OPV AI Realty Tech`,
      description: article.description,
      url: `/blog/${slug}`,
      type: "article",
      images: [
        {
          url: article.image,
          alt: article.title,
        },
      ],
    },
  };
}

async function BlogDetailContent({ params }: Props) {
  const { slug } = await params;
  const article = blogArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const categoryHref = getBlogCategoryHref(article.category);
  const articleUrl = `${SITE_CONFIG.url}/blog/${slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.description,
        image: article.image,
        articleSection: article.category,
        url: articleUrl,
        publisher: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
          { name: article.category, item: categoryHref },
          { name: article.title, item: `/blog/${slug}` },
        ],
        `${articleUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={schema} />
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] px-6 py-16 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#075B3B]">
              Blog
            </Link>
            <span>/</span>
            <Link href={categoryHref} className="hover:text-[#075B3B]">
              {article.category}
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              {article.title}
            </span>
          </nav>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#075B3B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#647586]">
            <Link
              href={categoryHref}
              className="rounded-full border border-[#075B3B]/15 bg-white px-3.5 py-1 text-[#075B3B] transition hover:border-[#075B3B]/35 hover:bg-[#075B3B] hover:text-white"
            >
              {article.category}
            </Link>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-[#C6A052]" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-[#075B3B]" />
              {article.readTime}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-base leading-8 text-[#526577] sm:text-lg">
            {article.description}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-4xl space-y-6 px-6 py-16 text-base leading-8 text-[#526577] sm:px-10">
        {article.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <div className="mt-12 rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-8 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Discuss With Our Team
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-[#263C50]">
              Exploring similar solutions for your business?
            </h2>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-0 sm:shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Contact Us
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

export default function BlogDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticlePageFallback />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
