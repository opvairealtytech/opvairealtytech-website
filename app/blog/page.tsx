import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ArrowRight,
  CalendarDays,
  Clock3,
} from "lucide-react";
import {
  blogArticles,
  getBlogCategoryHref,
} from "@/lib/content/blog";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "../components/shared/JsonLd";
import BlogCatalogSection from "../components/blog/BlogCatalogSection";
import BlogCtaSection from "../components/blog/BlogCtaSection";

export const metadata: Metadata = {
  title: {
    absolute: "Blog & Technology Articles | OPV AI Realty Tech",
  },
  description:
    "Read articles from OPV AI Realty Tech on artificial intelligence, software engineering, business automation, real estate technology and digital growth.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Technology Articles | OPV AI Realty Tech",
    description:
      "Explore articles on AI automation, software development, real estate technology and digital business growth.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  const featuredArticle =
    blogArticles.find((article) => article.featured) ?? blogArticles[0];

  const pageUrl = `${SITE_CONFIG.url}/blog`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Blog & Technology Articles | OPV AI Realty Tech",
        description:
          "Read articles from OPV AI Realty Tech on artificial intelligence, software engineering, business automation, real estate technology and digital growth.",
        isPartOf: {
          "@id": `${SITE_CONFIG.url}/#website`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={schema} />
      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] px-6 py-20 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Blog
            </span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            <BookOpen size={15} />
            OPV Blog &amp; Articles
          </span>

          <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
            Ideas, Insights &amp;
            <span className="mt-2 block text-[#075B3B]">
              Technology Perspectives.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
            Explore articles on artificial intelligence, software engineering,
            business automation, real estate technology and sustainable digital
            growth.
          </p>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      {featuredArticle && (
        <section className="px-6 py-16 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-1 w-10 rounded-full bg-[#C6A052]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Featured Article
              </p>
            </div>

            <article className="grid overflow-hidden rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] lg:grid-cols-2">
              <div className="relative min-h-[260px] overflow-hidden sm:min-h-[360px]">
                <Image
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-12">
                <Link
                  href={getBlogCategoryHref(featuredArticle.category)}
                  className="w-fit rounded-full border border-[#075B3B]/15 bg-white px-4 py-1.5 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B]/35 hover:bg-[#075B3B] hover:text-white"
                >
                  {featuredArticle.category}
                </Link>

                <h2 className="mt-6 text-2xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
                  {featuredArticle.title}
                </h2>

                <p className="mt-5 text-sm leading-8 text-[#526577] sm:text-base">
                  {featuredArticle.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-medium text-[#647586]">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} className="text-[#C6A052]" />
                    {featuredArticle.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={15} className="text-[#075B3B]" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-[#075B3B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Read Article <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* BLOG LISTING & URL CATEGORY LINKS */}
      <BlogCatalogSection articles={blogArticles} />

      {/* CTA */}
      <BlogCtaSection />
    </main>
  );
}
