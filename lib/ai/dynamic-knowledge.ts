import { insights } from "@/lib/content/articles";
import { CLIENT_PARTNERS } from "@/lib/content/clients";
import {
  CORE_INDUSTRIES,
  CORE_PRODUCTS,
  CORE_SOLUTIONS,
} from "@/lib/content/navigation";

export type KnowledgeEntry = {
  id: string;
  badge: "Solution" | "Industry" | "Product" | "Client" | "Insight";
  title: string;
  summary: string;
};

function generateTopicEntries(): KnowledgeEntry[] {
  const entries: KnowledgeEntry[] = [];

  for (const solution of CORE_SOLUTIONS) {
    entries.push({
      id: `solution-${solution.href.replace(/\//g, "-")}`,
      badge: "Solution",
      title: solution.title,
      summary: solution.description,
    });
  }

  for (const industry of CORE_INDUSTRIES) {
    entries.push({
      id: `industry-${industry.href.replace(/\//g, "-")}`,
      badge: "Industry",
      title: industry.title,
      summary: `OPV AI Realty Tech provides technology solutions for the ${industry.title} industry, including custom software, AI automation, and digital growth services.`,
    });
  }

  for (const product of CORE_PRODUCTS) {
    entries.push({
      id: `product-${product.href.replace(/\//g, "-")}`,
      badge: "Product",
      title: product.title,
      summary: product.description,
    });
  }

  for (const client of CLIENT_PARTNERS) {
    entries.push({
      id: `client-${client.id}`,
      badge: "Client",
      title: client.name,
      summary: client.profile,
    });
  }

  for (const article of insights) {
    entries.push({
      id: `insight-${article.slug}`,
      badge: "Insight",
      title: article.title,
      summary: article.description,
    });
  }

  return entries;
}

let knowledgeBase: KnowledgeEntry[] = generateTopicEntries();

export function refreshKnowledgeBase(): void {
  knowledgeBase = generateTopicEntries();
}

export function getKnowledgeBase(): KnowledgeEntry[] {
  return knowledgeBase;
}
