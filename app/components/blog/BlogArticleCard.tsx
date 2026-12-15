import Link from "next/link";
import Image from "next/image";
import { CalendarDays, Clock3, ChevronRight } from "lucide-react";
import { getBlogCategoryHref, type BlogArticle } from "@/lib/content/blog";

type BlogArticleCardProps = {
  article: BlogArticle;
};

export default function BlogArticleCard({ article }: BlogArticleCardProps) {
  const categoryHref = getBlogCategoryHref(article.category);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_18px_40px_rgba(38,60,80,0.08)]">
      <Link
        href={`/blog/${article.slug}`}
        className="relative block h-52 overflow-hidden"
      >
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link
          href={categoryHref}
          className="w-fit rounded-full border border-[#075B3B]/15 bg-[#F0F6F1] px-3 py-1 text-[11px] font-bold text-[#075B3B] transition hover:border-[#075B3B]/35 hover:bg-[#075B3B] hover:text-white"
        >
          {article.category}
        </Link>

        <h3 className="mt-4 text-lg font-extrabold leading-snug text-[#263C50] transition group-hover:text-[#075B3B]">
          <Link href={`/blog/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-[#526577]">
          {article.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E9E3] pt-4 text-xs text-[#647586]">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} className="text-[#C6A052]" />
            {article.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock3 size={14} className="text-[#075B3B]" />
            {article.readTime}
          </span>
        </div>

        <Link
          href={`/blog/${article.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] transition group-hover:gap-3"
        >
          Read Article <ChevronRight size={16} />
        </Link>
      </div>
    </article>
  );
}
