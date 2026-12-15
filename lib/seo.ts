// SEO utility functions and helpers

export function generateCanonicalUrl(path: string): string {
  const baseUrl = "https://www.opvairealtytech.com";
  return `${baseUrl}${path}`;
}

export function generateMetaTitle(title: string): string {
  return `${title} | OPV AI Realty Tech`;
}

export function generateMetaDescription(description: string): string {
  const maxLength = 160;
  if (description.length <= maxLength) {
    return description;
  }
  return description.substring(0, maxLength - 3) + "...";
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function generateServiceSchema(
  name: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: "OPV AI Realty Tech Private Limited",
      url: "https://www.opvairealtytech.com",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function generateArticleSchema(
  title: string,
  description: string,
  url: string,
  publishedDate: string,
  modifiedDate: string,
  authorName: string = "OPV AI Realty Tech"
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished: publishedDate,
    dateModified: modifiedDate,
    author: {
      "@type": "Organization",
      name: authorName,
      url: "https://www.opvairealtytech.com",
    },
    publisher: {
      "@type": "Organization",
      name: "OPV AI Realty Tech Private Limited",
      logo: {
        "@type": "ImageObject",
        url: "https://www.opvairealtytech.com/images/logo2.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function generateProductSchema(
  name: string,
  description: string,
  url: string,
  price?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: price
      ? {
          "@type": "Offer",
          price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        }
      : undefined,
    provider: {
      "@type": "Organization",
      name: "OPV AI Realty Tech Private Limited",
      url: "https://www.opvairealtytech.com",
    },
  };
}
