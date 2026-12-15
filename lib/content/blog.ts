export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  image: string;
  content: string[];
};

type BlogCategoryMeta = {
  slug: string;
  name: string;
  description: string;
};

export const blogCategories: BlogCategoryMeta[] = [
  {
    slug: "artificial-intelligence",
    name: "Artificial Intelligence",
    description:
      "Articles on artificial intelligence, AI agents, intelligent customer engagement, and business transformation.",
  },
  {
    slug: "real-estate-technology",
    name: "Real Estate Technology",
    description:
      "Perspectives on property portals, digital real estate discovery, and technology adoption in real estate.",
  },
  {
    slug: "business-automation",
    name: "Business Automation",
    description:
      "Practical guides to workflow automation, connected business systems, and operational efficiency.",
  },
  {
    slug: "software-development",
    name: "Software Development",
    description:
      "Engineering insights covering custom software development, application architecture, and business scalability.",
  },
  {
    slug: "digital-growth",
    name: "Digital Growth",
    description:
      "Guides to digital presence, search visibility, websites, and sustainable online business growth.",
  },
];

export function getBlogCategoryBySlug(
  slug: string
): BlogCategoryMeta | undefined {
  return blogCategories.find((item) => item.slug === slug);
}

export function getBlogCategoryHref(categoryName: string): string {
  const match = blogCategories.find((item) => item.name === categoryName);
  return match ? `/blog/category/${match.slug}` : "/blog";
}

export const blogArticles: BlogArticle[] = [
  {
    slug: "how-ai-is-transforming-modern-businesses",
    title: "How Artificial Intelligence Is Transforming Modern Businesses",
    description:
      "Explore how AI-powered tools and intelligent automation change business operations.",
    excerpt:
      "Explore how AI-powered tools and intelligent automation are changing business operations, customer experiences and decision-making.",
    category: "Artificial Intelligence",
    date: "November 2026",
    readTime: "6 min read",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    content: [
      "AI-powered tools can help businesses automate repetitive work, improve customer experiences and make more informed decisions.",
      "The strongest implementations begin with a specific operational challenge and keep people responsible for important outcomes.",
    ],
  },
  {
    slug: "role-of-technology-in-modern-real-estate",
    title: "The Role of Technology in Modern Real Estate",
    description:
      "How digital platforms and property technology are changing the real estate industry.",
    excerpt:
      "Understand how digital platforms, property technology and online experiences are changing the real estate industry.",
    category: "Real Estate Technology",
    date: "November 2026",
    readTime: "5 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Digital platforms make property information more accessible and help buyers, sellers and agents coordinate efficiently.",
      "Property technology should improve trusted, transparent and practical experiences across the customer journey.",
    ],
  },
  {
    slug: "business-automation-guide-for-growing-companies",
    title: "Business Automation: A Practical Guide for Growing Companies",
    description:
      "A practical introduction to workflow automation for growing businesses.",
    excerpt:
      "Learn how workflow automation can help businesses organize repetitive tasks and improve operational processes.",
    category: "Business Automation",
    date: "November 2026",
    readTime: "7 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Workflow automation helps teams connect tools and reduce repetitive manual tasks.",
      "A strong implementation starts by mapping the process, defining ownership and measuring operational results.",
    ],
  },
  {
    slug: "why-custom-software-matters-for-business-growth",
    title: "Why Custom Software Matters for Business Growth",
    description:
      "How software designed around business requirements supports growth.",
    excerpt:
      "Discover how software designed around specific business requirements can support digital operations.",
    category: "Software Development",
    date: "November 2026",
    readTime: "6 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Custom software can support business-specific workflows that generic tools do not handle effectively.",
      "A practical design process balances immediate requirements with maintainability and future change.",
    ],
  },
  {
    slug: "building-a-strong-digital-presence",
    title: "Building a Strong Digital Presence for Your Business",
    description:
      "The role of websites, search visibility and digital experiences.",
    excerpt:
      "Explore the role of websites, search visibility and digital experiences in building an online presence.",
    category: "Digital Growth",
    date: "November 2026",
    readTime: "5 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    content: [
      "A strong digital presence combines useful content, a clear website experience and consistent business information.",
      "Search visibility should be supported by genuine expertise and accessible, trustworthy pages.",
    ],
  },
  {
    slug: "ai-powered-customer-engagement",
    title: "AI-Powered Customer Engagement: What Businesses Should Know",
    description:
      "How AI-assisted communication can support customer interactions.",
    excerpt:
      "A look at how AI-assisted communication can support customer interactions and business workflows.",
    category: "Artificial Intelligence",
    date: "November 2026",
    readTime: "6 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85",
    content: [
      "AI-assisted communication can answer common questions and route customer requests more efficiently.",
      "Clear escalation paths and human oversight remain important for reliable customer experiences.",
    ],
  },
  {
    slug: "ai-business-transformation",
    title: "AI in Business Transformation",
    description: "How AI is changing business operations.",
    excerpt:
      "Understand how organizations adopt artificial intelligence and workflow automation to modernize everyday business operations.",
    category: "Artificial Intelligence",
    date: "November 2026",
    readTime: "4 min read",
    featured: false,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",
    content: [
      "AI is changing how businesses approach their operations.",
      "Organizations can adopt automation to improve workflows.",
    ],
  },
];
