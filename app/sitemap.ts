import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site";
import { insights } from "@/lib/content/articles";
import { blogArticles, blogCategories } from "@/lib/content/blog";

const routes = [
  "",
  "/about",
  "/approach",
  "/contact",
  "/products",
  "/case-studies",
  "/valued-clients",
  "/opv-edge",
  "/blog",
  "/insights",
  "/services/seo-services",
  "/industries",
  "/industries/banking-finance",
  "/industries/education",
  "/industries/enterprise-corporate",
  "/industries/healthcare",
  "/industries/it-technology",
  "/industries/logistics",
  "/industries/manufacturing",
  "/industries/real-estate",
  "/industries/retail-ecommerce",
  "/industries/travel-tourism",
  "/solutions",
  "/solutions/ai-intelligent-automation",
  "/solutions/crm-erp-business-systems",
  "/solutions/cybersecurity-it-solutions",
  "/solutions/data-business-intelligence",
  "/solutions/digital-growth-marketing",
  "/solutions/exclusive-branding",
  "/solutions/opv-connect",
  "/solutions/saas-cloud-devops",
  "/solutions/software-engineering",
  "/solutions/web-mobile-experiences",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const currentDate = new Date();

  const staticPages = routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: currentDate,
    changeFrequency:
      route === "" || route === "/blog" || route === "/insights"
        ? ("weekly" as const)
        : route === "/contact" || route === "/about"
          ? ("monthly" as const)
          : ("monthly" as const),
    priority:
      route === ""
        ? 1.0
        : route === "/solutions" ||
            route === "/products" ||
            route === "/industries" ||
            route === "/services/seo-services" ||
            route === "/case-studies"
          ? 0.9
          : route.startsWith("/solutions/") || route.startsWith("/industries/")
            ? 0.8
            : route === "/contact" || route === "/about"
              ? 0.7
              : 0.5,
  }));

  const dynamicPages = [
    ...insights.map((article) => ({
      url: `${SITE_CONFIG.url}/insights/${article.slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogCategories.map((category) => ({
      url: `${SITE_CONFIG.url}/blog/category/${category.slug}`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...blogArticles.map((article) => ({
      url: `${SITE_CONFIG.url}/blog/${article.slug}`,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  return [...staticPages, ...dynamicPages];
}
