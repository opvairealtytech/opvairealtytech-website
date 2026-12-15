import Link from "next/link";
import { blogCategories } from "@/lib/content/blog";

type BlogCategoryNavProps = {
  activeCategorySlug?: string;
};

export default function BlogCategoryNav({
  activeCategorySlug,
}: BlogCategoryNavProps) {
  const isAllActive = !activeCategorySlug;

  return (
    <nav
      aria-label="Blog Categories"
      className="mt-9 flex gap-3 overflow-x-auto pb-3"
    >
      <Link
        href="/blog"
        aria-current={isAllActive ? "page" : undefined}
        className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
          isAllActive
            ? "bg-[#075B3B] text-white"
            : "border border-[#E5E9E3] bg-white text-[#526577] hover:border-[#075B3B]/40 hover:text-[#075B3B]"
        }`}
      >
        All Articles
      </Link>

      {blogCategories.map((category) => {
        const isActive = activeCategorySlug === category.slug;

        return (
          <Link
            key={category.slug}
            href={`/blog/category/${category.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
              isActive
                ? "bg-[#075B3B] text-white"
                : "border border-[#E5E9E3] bg-white text-[#526577] hover:border-[#075B3B]/40 hover:text-[#075B3B]"
            }`}
          >
            {category.name}
          </Link>
        );
      })}
    </nav>
  );
}
