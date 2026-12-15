import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import {
  blogArticles,
  blogCategories,
  getBlogCategoryBySlug,
} from "@/lib/content/blog";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";
import ArticlePageFallback from "@/app/components/shared/ArticlePageFallback";
import JsonLd from "@/app/components/shared/JsonLd";
import BlogCatalogSection from "@/app/components/blog/BlogCatalogSection";
import BlogCtaSection from "@/app/components/blog/BlogCtaSection";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return blogCategories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getBlogCategoryBySlug(categorySlug);
  if (!category) return {};

  const canonicalPath = `/blog/category/${category.slug}`;

  return {
    title: {
      absolute: `${category.name} Articles | OPV AI Realty Tech Blog`,
    },
    description: category.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${category.name} Articles | OPV AI Realty Tech Blog`,
      description: category.description,
      url: canonicalPath,
      type: "website",
    },
  };
}

async function BlogCategoryContent({ params }: Props) {
  const { category: categorySlug } = await params;
  const category = getBlogCategoryBySlug(categorySlug);
  if (!category) notFound();

  const categoryArticles = blogArticles.filter(
    (article) => article.category === category.name
  );

  const pageUrl = `${SITE_CONFIG.url}/blog/category/${category.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${category.name} Articles | OPV AI Realty Tech`,
        description: category.description,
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
          { name: category.name, item: `/blog/category/${category.slug}` },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#263C50]">
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] px-6 py-20 sm:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#075B3B]">
              Blog
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              {category.name}
            </span>
          </nav>

          <span className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            <BookOpen size={15} />
            Blog Category
          </span>

          <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
            {category.name}
            <span className="mt-2 block text-[#075B3B]">
              Articles &amp; Perspectives.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
            {category.description}
          </p>

          <Link
            href="/blog"
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All Blog Articles
          </Link>
        </div>
      </section>

      {/* CATEGORY CATALOG */}
      <BlogCatalogSection
        articles={categoryArticles}
        activeCategorySlug={category.slug}
        heading={`${category.name} Articles`}
        subheading={category.description}
      />

      {/* CTA */}
      <BlogCtaSection />
    </main>
  );
}

export default function BlogCategoryPage({ params }: Props) {
  return (
    <Suspense fallback={<ArticlePageFallback />}>
      <BlogCategoryContent params={params} />
    </Suspense>
  );
}
