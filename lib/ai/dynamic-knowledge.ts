import { insights } from "@/lib/content/articles";
import { blogArticles, blogCategories } from "@/lib/content/blog";
import { CLIENT_PARTNERS } from "@/lib/content/clients";
import {
  CORE_INDUSTRIES,
  CORE_PRODUCTS,
  CORE_SOLUTIONS,
} from "@/lib/content/navigation";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";

export type AssistantActionLink = {
  label: string;
  href: string;
  external?: boolean;
};

type AssistantResponse = {
  title: string;
  badge: string;
  summary: string;
  highlights?: string[];
  links: AssistantActionLink[];
  followUps: string[];
  outOfScope?: boolean;
};

type TopicEntry = {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  phrases: string[];
  coreKeywords?: string[];
  keywords: string[];
  contextKeywords?: string[];
  links: AssistantActionLink[];
  followUps: string[];
};

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "about", "can", "do", "does", "for", "from",
  "give", "have", "help", "how", "i", "in", "is", "it", "me", "more",
  "my", "of", "on", "or", "our", "please", "show", "tell", "that", "the",
  "their", "this", "to", "us", "want", "what", "when", "where", "which",
  "who", "with", "you", "your",
]);

const GREETING_PATTERNS = [
  /^(?:hi|hello|hey|namaste|good\s+(?:morning|afternoon|evening)|greetings)[!.\s]*$/i,
];

const OFF_TOPIC_PATTERNS = [
  /\b(?:weather|temperature|forecast|rain|climate)\b/i,
  /\b(?:cricket|football|soccer|ipl|fifa|nba|tennis|olympics|match\s+score)\b/i,
  /\b(?:movie|film|song|lyrics|netflix|actor|actress|celebrity|trailer)\b/i,
  /\b(?:recipe|cook|cooking|biryani|pizza|cake|ingredients|restaurant)\b/i,
  /\b(?:joke|riddle|poem|story|roast|meme|horoscope|zodiac)\b/i,
  /\b(?:president|prime\s+minister|election|politics|parliament|minister)\b/i,
  /\b(?:ceo\s+of|founder\s+of|who\s+is)\b/i,
  /\b(?:capital\s+of|population\s+of|who\s+invented|history\s+of|world\s+war)\b/i,
  /\b(?:bitcoin|crypto\s+price|stock\s+price|nifty|sensex|forex)\b/i,
  /\b(?:headache|fever|medicine|tablet|symptoms|diet\s+plan|workout)\b/i,
  /\b(?:iphone|samsung|playstation|xbox)\b/i,
  /\b(?:write|generate|solve|debug|fix)\s+(?:a\s+|me\s+|this\s+)?(?:python|java|c\+\+|javascript|sql|leet ?code|homework|assignment|essay|letter)\b/i,
  /\b(?:translate|meaning\s+of\s+life|math\s+problem|integral|derivative|algebra)\b/i,
];

const OPV_WHATSAPP_URL = getWhatsAppUrl(
  "Hello OPV AI Realty Tech, I was using the AI Assistant on your website and would like to speak with your team."
);

// ==========================================
// DYNAMIC KNOWLEDGE BASE GENERATOR
// ==========================================

function generateKeywords(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));

  return [...new Set(words)];
}

function generateTopicEntries(): TopicEntry[] {
  const entries: TopicEntry[] = [];

  // 1. Solutions
  CORE_SOLUTIONS.forEach((solution) => {
    const keywords = generateKeywords(`${solution.title} ${solution.description}`);
    entries.push({
      id: `solution-${solution.href.replace(/\//g, "-")}`,
      badge: "Solution",
      title: solution.title,
      summary: solution.description,
      highlights: [
        `Part of OPV's ${CORE_SOLUTIONS.length} technology solutions`,
        `Serves multiple industries`,
      ],
      phrases: [solution.title, solution.description],
      coreKeywords: [solution.title.toLowerCase()],
      keywords,
      contextKeywords: ["solution", "service", "offering", "technology"],
      links: [{ label: `Learn About ${solution.title}`, href: solution.href }],
      followUps: [
        "What industries do you serve?",
        "Tell me about OPV Connect",
        "What products do you offer?",
      ],
    });
  });

  // 2. Industries
  CORE_INDUSTRIES.forEach((industry) => {
    const keywords = generateKeywords(industry.title);
    entries.push({
      id: `industry-${industry.href.replace(/\//g, "-")}`,
      badge: "Industry",
      title: industry.title,
      summary: `OPV AI Realty Tech provides technology solutions for the ${industry.title} industry, including custom software, AI automation, and digital growth services.`,
      highlights: [
        `One of ${CORE_INDUSTRIES.length} supported industries`,
        `Tailored technology solutions`,
      ],
      phrases: [industry.title, industry.shortTitle],
      coreKeywords: [industry.title.toLowerCase(), industry.shortTitle.toLowerCase()],
      keywords,
      contextKeywords: ["industry", "sector", "vertical", "domain"],
      links: [{ label: `Explore ${industry.title}`, href: industry.href }],
      followUps: [
        "What solutions do you offer?",
        "Tell me about OPV Connect",
        "View case studies",
      ],
    });
  });

  // 3. Products
  CORE_PRODUCTS.forEach((product) => {
    const keywords = generateKeywords(`${product.title} ${product.description}`);
    entries.push({
      id: `product-${product.href.replace(/\//g, "-")}`,
      badge: "Product",
      title: product.title,
      summary: product.description,
      highlights: [
        `Part of OPV's product portfolio`,
        `Enterprise-grade solution`,
      ],
      phrases: [product.title, product.description],
      coreKeywords: [product.title.toLowerCase()],
      keywords,
      contextKeywords: ["product", "platform", "software", "tool"],
      links: [{ label: `View ${product.title}`, href: product.href }],
      followUps: [
        "What other products do you have?",
        "Tell me about OPV Connect",
        "Contact for demo",
      ],
    });
  });

  // 4. Clients
  CLIENT_PARTNERS.forEach((client) => {
    const keywords = generateKeywords(
      `${client.name} ${client.profile} ${client.services.join(" ")}`
    );
    entries.push({
      id: `client-${client.id}`,
      badge: "Client",
      title: client.name,
      summary: client.profile,
      highlights: client.services.slice(0, 3),
      phrases: [client.name, client.profile, ...client.services],
      coreKeywords: [client.name.toLowerCase()],
      keywords,
      contextKeywords: ["client", "partner", "case study", "work"],
      links: [
        { label: "View Client Showcase", href: "/case-studies" },
        ...(client.website ? [{ label: "Visit Website", href: client.website, external: true }] : []),
      ],
      followUps: [
        "What other clients do you have?",
        "Tell me about your services",
        "How can I become a client?",
      ],
    });
  });

  // 5. Blog Articles
  blogArticles.forEach((article) => {
    const keywords = generateKeywords(`${article.title} ${article.excerpt}`);
    entries.push({
      id: `blog-${article.slug}`,
      badge: "Blog",
      title: article.title,
      summary: article.excerpt,
      highlights: [
        `Published in ${article.category}`,
        `Part of OPV's knowledge base`,
      ],
      phrases: [article.title, article.excerpt, article.category],
      coreKeywords: [article.title.toLowerCase()],
      keywords,
      contextKeywords: ["blog", "article", "insight", "knowledge"],
      links: [{ label: "Read Article", href: `/blog/${article.slug}` }],
      followUps: [
        "More blog articles",
        "What services do you offer?",
        "Tell me about OPV Connect",
      ],
    });
  });

  // 6. Insights Articles
  insights.forEach((article) => {
    const keywords = generateKeywords(`${article.title} ${article.description}`);
    entries.push({
      id: `insight-${article.slug}`,
      badge: "Insight",
      title: article.title,
      summary: article.description,
      highlights: [
        `Part of OPV's insights library`,
        `Expert knowledge sharing`,
      ],
      phrases: [article.title, article.description],
      coreKeywords: [article.title.toLowerCase()],
      keywords,
      contextKeywords: ["insight", "article", "resource", "guide"],
      links: [{ label: "Read Insight", href: `/insights/${article.slug}` }],
      followUps: [
        "More insights",
        "What solutions do you offer?",
        "How can I contact OPV?",
      ],
    });
  });

  // 7. Blog Categories
  blogCategories.forEach((category) => {
    const keywords = generateKeywords(category.name);
    entries.push({
      id: `blog-category-${category.slug}`,
      badge: "Category",
      title: `${category.name} Articles`,
      summary: `Browse all articles in the ${category.name} category on OPV's blog.`,
      highlights: [
        `${blogArticles.filter((a) => a.category === category.slug).length} articles`,
        `Expert knowledge and insights`,
      ],
      phrases: [category.name],
      coreKeywords: [category.name.toLowerCase()],
      keywords,
      contextKeywords: ["blog", "category", "articles", "topics"],
      links: [{ label: `Browse ${category.name}`, href: `/blog/category/${category.slug}` }],
      followUps: [
        "What other categories do you have?",
        "Latest blog articles",
        "Tell me about OPV Connect",
      ],
    });
  });

  return entries;
}

// ==========================================
// RESPONSE TEMPLATES
// ==========================================

const OUT_OF_SCOPE_RESPONSE: AssistantResponse = {
  title: "Website Scope Notice",
  badge: "OPV Website Only",
  summary:
    "I am dedicated strictly to OPV AI Realty Tech Private Limited and cannot answer questions outside this website.",
  highlights: [
    `Ask about our ${CORE_SOLUTIONS.length} technology solutions, OPV Connect (CPaaS), or Personal & Corporate Brand Strategy.`,
    `Explore our ${CORE_INDUSTRIES.length} supported industries, platforms (Open Plots & Villas, AARNA GrowthOS), blog articles, or contact details.`,
  ],
  links: [
    { label: "Explore All Solutions", href: "/solutions" },
    { label: "View Products", href: "/products" },
    { label: "Contact OPV Team", href: "/contact" },
  ],
  followUps: [
    "What does OPV AI do?",
    "Tell me about OPV Connect",
    "What products do you offer?",
  ],
  outOfScope: true,
};

const GREETING_RESPONSE: AssistantResponse = {
  title: "Welcome to OPV AI Realty Tech",
  badge: "OPV AI Assistant",
  summary: `${SITE_CONFIG.legalName} helps organizations build smarter software, automate workflows with AI, launch SaaS & CRM platforms, communicate through OPV Connect, and scale brand visibility.`,
  highlights: [
    `${CORE_SOLUTIONS.length} specialized technology & growth verticals across ${CORE_INDUSTRIES.length} industries`,
    `Headquartered in ${SITE_CONFIG.location}`,
  ],
  links: [
    { label: "Explore Solutions", href: "/solutions" },
    { label: "View Industries", href: "/industries" },
    { label: "Browse Blog", href: "/blog" },
  ],
  followUps: [
    "What does OPV AI do?",
    "Tell me about OPV Connect",
    "What products do you offer?",
  ],
};

const CONTACT_RESPONSE: AssistantResponse = {
  title: "Contact OPV AI Realty Tech",
  badge: "Contact Information",
  summary: `You can reach ${SITE_CONFIG.legalName} through multiple channels for business enquiries, consultations, or partnership discussions.`,
  highlights: [
    `Phone: ${SITE_CONFIG.displayPhones}`,
    `Email: ${SITE_CONFIG.email}`,
    `Office: ${SITE_CONFIG.location}`,
  ],
  links: [
    { label: "Full Contact Page", href: "/contact" },
    { label: "BOOK A CALL (Calendly)", href: SITE_CONFIG.calendlyUrl, external: true },
    { label: "WhatsApp Us", href: OPV_WHATSAPP_URL, external: true },
  ],
  followUps: [
    "What services do you offer?",
    "Tell me about OPV Connect",
    "View case studies",
  ],
};

// ==========================================
// KNOWLEDGE BASE
// ==========================================

let knowledgeBase: TopicEntry[] = generateTopicEntries();

// Function to refresh knowledge base (call this when content changes)
export function refreshKnowledgeBase(): void {
  knowledgeBase = generateTopicEntries();
  console.log("AI Knowledge Base refreshed:", knowledgeBase.length, "entries");
}

// Get current knowledge base
export function getKnowledgeBase(): TopicEntry[] {
  return knowledgeBase;
}

// ==========================================
// SEARCH ENGINE
// ==========================================

function calculateRelevance(
  query: string,
  entry: TopicEntry
): number {
  const queryLower = query.toLowerCase();
  const queryWords = queryLower.split(/\s+/).filter((w) => w.length > 2);

  let score = 0;

  // Core keyword match (highest weight)
  entry.coreKeywords?.forEach((keyword) => {
    if (queryLower.includes(keyword)) {
      score += 10;
    }
  });

  // Phrase match (high weight)
  entry.phrases.forEach((phrase) => {
    if (queryLower.includes(phrase.toLowerCase())) {
      score += 5;
    }
  });

  // Keyword match (medium weight)
  entry.keywords.forEach((keyword) => {
    if (queryWords.includes(keyword)) {
      score += 2;
    }
  });

  // Context keyword match (low weight)
  entry.contextKeywords?.forEach((keyword) => {
    if (queryWords.includes(keyword)) {
      score += 1;
    }
  });

  return score;
}

function findBestMatch(query: string): TopicEntry | null {
  const scoredEntries = knowledgeBase
    .map((entry) => ({
      entry,
      score: calculateRelevance(query, entry),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scoredEntries.length > 0 ? scoredEntries[0].entry : null;
}

// ==========================================
// RESPONSE GENERATOR
// ==========================================

export function generateAIResponse(query: string): AssistantResponse {
  const trimmedQuery = query.trim();

  // Check for greeting
  if (GREETING_PATTERNS.some((pattern) => pattern.test(trimmedQuery))) {
    return GREETING_RESPONSE;
  }

  // Check for off-topic
  if (OFF_TOPIC_PATTERNS.some((pattern) => pattern.test(trimmedQuery))) {
    return OUT_OF_SCOPE_RESPONSE;
  }

  // Check for contact-related queries
  const contactKeywords = ["contact", "reach", "phone", "email", "address", "call", "meet", "visit"];
  if (contactKeywords.some((kw) => trimmedQuery.toLowerCase().includes(kw))) {
    return CONTACT_RESPONSE;
  }

  // Search knowledge base
  const match = findBestMatch(trimmedQuery);

  if (match) {
    return {
      title: match.title,
      badge: match.badge,
      summary: match.summary,
      highlights: match.highlights,
      links: match.links,
      followUps: match.followUps,
    };
  }

  // Default response when no match found
  return {
    title: "Explore OPV AI Realty Tech",
    badge: "Knowledge Base",
    summary: `I couldn't find specific information about "${trimmedQuery}". However, I can help you with our ${CORE_SOLUTIONS.length} technology solutions, ${CORE_INDUSTRIES.length} industries, products, blog articles, or contact information.`,
    highlights: [
      `Browse our ${CORE_SOLUTIONS.length} specialized solutions`,
      `Explore industries we serve`,
      `Read our blog and insights`,
    ],
    links: [
      { label: "All Solutions", href: "/solutions" },
      { label: "All Industries", href: "/industries" },
      { label: "Blog & Insights", href: "/blog" },
    ],
    followUps: [
      "What does OPV AI do?",
      "Tell me about OPV Connect",
      "What products do you offer?",
    ],
  };
}

export const AI_QUICK_PROMPTS = [
  "What does OPV AI do?",
  "Tell me about OPV Connect",
  "AI & Automation solutions",
  "Personal & Corporate Brand Strategy",
  "What products do you offer?",
  "How can I contact OPV?",
] as const;
