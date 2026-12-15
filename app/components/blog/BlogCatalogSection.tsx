import type { BlogArticle } from "@/lib/content/blog";
import { BlogArticleGrid, BlogCatalogFrame } from "./BlogCatalogFrame";

type BlogCatalogSectionProps = {
  articles: BlogArticle[];
  activeCategorySlug?: string;
  heading?: string;
  subheading?: string;
};

export default function BlogCatalogSection({
  articles,
  activeCategorySlug,
  heading = "Latest Articles",
  subheading = "Insights and practical guides for a technology-driven future.",
}: BlogCatalogSectionProps) {
  return (
    <BlogCatalogFrame
      heading={heading}
      subheading={subheading}
      articleCount={articles.length}
      activeCategorySlug={activeCategorySlug}
    >
      <BlogArticleGrid articles={articles} />
    </BlogCatalogFrame>
  );
}
