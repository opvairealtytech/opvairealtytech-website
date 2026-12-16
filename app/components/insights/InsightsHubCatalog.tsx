"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Building2,
  Clock3,
  Code2,
  Database,
  Globe2,
  Layers3,
  MessageCircle,
  Search,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import {
  INSIGHT_CATEGORIES,
  type Article,
  type InsightCategory,
} from "@/lib/content/articles";

const articleIcons: Record<string, LucideIcon> = {
  "ai-business": BrainCircuit,
  "ai-agents-for-business": BrainCircuit,
  "scalable-saas-development": Code2,
  "business-automation": Workflow,
  "crm-business-automation": Workflow,
  "connected-systems": Code2,
  "seo-aeo-geo": Search,
  "digital-foundation": Globe2,
  "cloud-business-intelligence": Database,
  "business-cybersecurity": ShieldCheck,
  "open-plots-and-villas-property-discovery": Building2,
  "aarna-growthos-operations-crm": Layers3,
  "opv-connect-omnichannel-cpaas": MessageCircle,
};

export default function InsightsHubCatalog({
  articles,
}: {
  articles: Article[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | InsightCategory
  >("All");

  const filteredArticles =
    selectedCategory === "All"
      ? articles
      : articles.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="latest-insights"
      className="scroll-mt-28 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              OPV Knowledge Hub
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#263C50] sm:text-4xl">
              Explore Our Insights Library
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#526577] sm:text-base">
              Browse practical engineering guides, product updates, and AI
              strategy perspectives by category.
            </p>
          </div>

          <span className="text-sm font-semibold text-[#647586]">
            Showing {filteredArticles.length} of {articles.length} Articles
          </span>
        </div>

        {/* CATEGORY FILTER BAR */}
        <div
          role="tablist"
          aria-label="Filter insights by category"
          className="mb-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
              selectedCategory === "All"
                ? "bg-[#075B3B] text-white shadow-xs"
                : "border border-[#E5E9E3] bg-white text-[#526577] hover:border-[#075B3B]/30 hover:text-[#075B3B]"
            }`}
          >
            All ({articles.length})
          </button>

          {INSIGHT_CATEGORIES.map((category) => {
            const count = articles.filter(
              (item) => item.category === category
            ).length;
            if (count === 0) return null;

            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  isActive
                    ? "bg-[#075B3B] text-white shadow-xs"
                    : "border border-[#E5E9E3] bg-white text-[#526577] hover:border-[#075B3B]/30 hover:text-[#075B3B]"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* ARTICLE CARDS GRID (SUMMARIES ONLY) */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article, index) => {
            const Icon = articleIcons[article.slug] ?? BookOpen;

            return (
              <article
                key={article.slug}
                className="group flex h-full flex-col rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/25 hover:shadow-[0_15px_40px_rgba(38,60,80,0.06)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-xs font-bold text-[#C6A052]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#075B3B]">
                  <span>{article.category}</span>
                  <span className="text-[#C6A052]">&bull;</span>
                  <span className="flex items-center gap-1 text-[#647586]">
                    <Clock3 className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold leading-snug text-[#263C50] group-hover:text-[#075B3B]">
                  <Link href={`/insights/${article.slug}`} className="hover:underline">
                    {article.title}
                  </Link>
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#526577]">
                  {article.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#E5E9E3] pt-4 text-[11px] text-[#647586]">
                  <span>{article.author}</span>
                  <span>{article.publishedDate}</span>
                </div>

                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] transition group-hover:gap-3"
                >
                  Read Full Article
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
