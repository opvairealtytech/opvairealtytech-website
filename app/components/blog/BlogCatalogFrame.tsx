import type { ReactNode } from "react";
import type { BlogArticle } from "@/lib/content/blog";
import BlogArticleCard from "./BlogArticleCard";
import BlogCategoryNav from "./BlogCategoryNav";

export function BlogArticleGrid({ articles }: { articles: BlogArticle[] }) {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <BlogArticleCard key={article.slug} article={article} />
      ))}
    </div>
  );
}

type BlogCatalogFrameProps = {
  heading: string;
  subheading: string;
  articleCount: number;
  activeCategorySlug?: string;
  children: ReactNode;
};

export function BlogCatalogFrame({
  heading,
  subheading,
  articleCount,
  activeCategorySlug,
  children,
}: BlogCatalogFrameProps) {
  return (
    <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] px-6 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Knowledge Hub
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#526577] sm:text-base">
              {subheading}
            </p>
          </div>

          <span className="w-fit rounded-full border border-[#E5E9E3] bg-white px-4 py-2 text-xs font-bold text-[#075B3B]">
            {articleCount} {articleCount === 1 ? "Article" : "Articles"}
          </span>
        </div>

        <BlogCategoryNav activeCategorySlug={activeCategorySlug} />

        {children}
      </div>
    </section>
  );
}
