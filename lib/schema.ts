import { SITE_CONFIG } from "./site";

type BreadcrumbItem = {
  name: string;
  item: string;
};

type FaqEntry = {
  question?: string;
  q?: string;
  answer?: string;
  a?: string;
};

export function buildBreadcrumbSchema(
  items: BreadcrumbItem[],
  id?: string,
  withContext = false
) {
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "BreadcrumbList",
    ...(id ? { "@id": id } : {}),
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item.startsWith("http")
        ? entry.item
        : `${SITE_CONFIG.url}${entry.item}`,
    })),
  };
}

export function buildWebPageSchema({
  url,
  name,
  description,
  speakableSelectors = ["h1", "h2", "[data-aeo-summary]"],
  withContext = false,
}: {
  url: string;
  name: string;
  description: string;
  speakableSelectors?: string[];
  withContext?: boolean;
}) {
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${SITE_CONFIG.url}/#website`,
    },
    about: {
      "@id": `${SITE_CONFIG.url}/#organization`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
  };
}

export function buildFaqSchema(
  items: FaqEntry[],
  withContext = false
) {
  return {
    ...(withContext ? { "@context": "https://schema.org" } : {}),
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question ?? faq.q ?? "",
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer ?? faq.a ?? "",
      },
    })),
  };
}
