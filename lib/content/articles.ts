export type ArticlePoint = {
  title: string;
  description: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category?: string;
  readTime?: string;
  showInHub?: boolean;
  content: string[];
  points?: ArticlePoint[];
  takeaway?: string;
};

export const insights: Article[] = [
  {
    slug: "ai-agents-for-business",
    title: "AI Agents for Business",
    description: "How AI agents support business automation.",
    category: "Artificial Intelligence",
    readTime: "5 min read",
    content: [
      "AI agents can help businesses automate repetitive workflows.",
      "Businesses can use intelligent systems to improve operational efficiency.",
    ],
  },
  {
    slug: "scalable-saas-development",
    title: "Scalable SaaS Development",
    description: "Building scalable cloud-based applications.",
    category: "SaaS & Software",
    readTime: "5 min read",
    content: [
      "Modern SaaS platforms require scalable architecture.",
      "Cloud infrastructure helps businesses handle increasing demand.",
    ],
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO and GEO",
    description:
      "Learn how search engine optimisation, answer engine optimisation and generative engine optimisation support digital visibility.",
    category: "Digital Growth",
    readTime: "6 min read",
    showInHub: true,
    content: [
      "People discover information through different kinds of search experiences. Traditional search engines, answer-focused experiences and generative AI tools each influence how content is found and understood. Businesses can create a stronger digital foundation by making their information useful, accessible and clearly structured.",
    ],
    points: [
      {
        title: "SEO: Search Engine Optimisation",
        description:
          "SEO focuses on improving a website's visibility in search engine results through useful content, technical quality and relevant site structure.",
      },
      {
        title: "AEO: Answer Engine Optimisation",
        description:
          "AEO focuses on making content clear and useful for direct-answer experiences, including concise explanations and structured information.",
      },
      {
        title: "GEO: Generative Engine Optimisation",
        description:
          "GEO focuses on making content understandable and useful in generative AI discovery experiences through clarity, relevance and credible information.",
      },
      {
        title: "A connected content strategy",
        description:
          "Useful pages, consistent business information, accessible site architecture and genuine expertise support a stronger overall presence.",
      },
    ],
    takeaway:
      "SEO, AEO and GEO should support one another. Focus on creating accurate, helpful content for people rather than chasing search visibility alone.",
  },
  {
    slug: "crm-business-automation",
    title: "CRM and Business Automation",
    description: "Improving customer management through automation.",
    category: "Business Automation",
    readTime: "4 min read",
    content: [
      "CRM systems centralize customer information.",
      "Automation can simplify sales and customer communication workflows.",
    ],
  },
  {
    slug: "cloud-business-intelligence",
    title: "Cloud Business Intelligence",
    description: "Using data to improve business decisions.",
    category: "Cloud & Data",
    readTime: "5 min read",
    content: [
      "Business intelligence converts operational data into useful insights.",
      "Cloud platforms support accessible analytics infrastructure.",
    ],
  },
  {
    slug: "business-cybersecurity",
    title: "Business Cybersecurity",
    description: "Protecting business systems and information.",
    category: "Cybersecurity",
    readTime: "5 min read",
    content: [
      "Businesses should protect their applications and sensitive information.",
      "Security controls should be implemented throughout the development lifecycle.",
    ],
  },
  {
    slug: "ai-business",
    title: "How AI Is Changing the Way Businesses Operate",
    description:
      "Discover how artificial intelligence supports better decisions, improves customer experiences and makes everyday operations more efficient.",
    category: "Artificial Intelligence",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "Artificial intelligence is becoming an important part of how modern organisations analyse information, support customers and manage everyday work. Rather than viewing AI as a standalone technology, businesses can consider it as a capability that supports people, processes and decisions.",
    ],
    points: [
      {
        title: "More informed decisions",
        description:
          "AI-supported analysis can help teams identify patterns in business information, understand trends and explore possible actions.",
      },
      {
        title: "Improved customer experiences",
        description:
          "Conversational assistants and intelligent support tools can help businesses respond to common customer needs more efficiently.",
      },
      {
        title: "Smarter everyday operations",
        description:
          "AI can assist with repetitive information tasks, document workflows, content preparation and internal knowledge access.",
      },
      {
        title: "A role for human oversight",
        description:
          "Business context, accountability and human judgement remain important when designing and using AI-enabled processes.",
      },
    ],
    takeaway:
      "Start with a specific business challenge, define what success looks like and select AI capabilities that support the people responsible for the outcome.",
  },
  {
    slug: "business-automation",
    title: "From Manual Work to Intelligent Automation",
    description:
      "Understand how connected workflows and automation reduce repetitive tasks and help teams focus on higher-value work.",
    category: "Business Automation",
    readTime: "4 min read",
    showInHub: true,
    content: [
      "Many business processes involve repeated actions across emails, spreadsheets, forms and different software tools. Intelligent automation connects these activities into more consistent workflows, helping teams reduce manual coordination and focus on work that requires human attention.",
    ],
    points: [
      {
        title: "Map the process first",
        description:
          "Understand how work currently moves between people and systems before deciding what should be automated.",
      },
      {
        title: "Connect the right tools",
        description:
          "Integrations can help information move between business applications without repeated manual entry.",
      },
      {
        title: "Build clear workflow rules",
        description:
          "Define triggers, responsibilities, approvals and exception handling so automated processes remain understandable.",
      },
      {
        title: "Measure and improve",
        description:
          "Review process time, errors and user feedback to understand whether the automation is delivering meaningful value.",
      },
    ],
    takeaway:
      "Good automation is not simply about removing human involvement. It is about designing a better process with appropriate checks, ownership and visibility.",
  },
  {
    slug: "connected-systems",
    title: "Why Businesses Need Connected Digital Systems",
    description:
      "Explore why disconnected tools create operational friction and how integrated business systems provide a clearer view of operations.",
    category: "Software & Technology",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "As organisations grow, they often adopt different tools for customer management, operations, finance, communication and reporting. When these systems do not work together, teams may face duplicate data, disconnected workflows and an incomplete view of business performance.",
    ],
    points: [
      {
        title: "A more consistent information flow",
        description:
          "Connected systems can reduce repeated data entry and help relevant information reach the teams that need it.",
      },
      {
        title: "Better operational visibility",
        description:
          "Integrated information can give decision-makers a clearer picture of customer activity and business processes.",
      },
      {
        title: "A more joined-up customer journey",
        description:
          "When customer-facing and internal systems are connected, teams can work from more consistent information.",
      },
      {
        title: "A foundation for future growth",
        description:
          "A well-planned technology architecture can make it easier to add services, workflows and capabilities over time.",
      },
    ],
    takeaway:
      "Choose systems based on how your business works, how information needs to flow and how the technology can scale with future requirements.",
  },
  {
    slug: "digital-foundation",
    title: "Building a Digital Foundation for Business Growth",
    description:
      "A practical look at the technology foundations businesses need to improve customer journeys and support sustainable growth.",
    category: "Digital Transformation",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "A business's digital foundation includes more than its website. It also includes the systems, data, customer touchpoints and operational processes that support daily work. A thoughtful foundation helps organisations improve their current operations while preparing for future opportunities.",
    ],
    points: [
      {
        title: "A clear digital presence",
        description:
          "A professional website and consistent digital identity help people understand the business and its offerings.",
      },
      {
        title: "Reliable business systems",
        description:
          "Choose software and platforms that support essential workflows and fit the organisation's actual requirements.",
      },
      {
        title: "Secure and organised data",
        description:
          "Establish suitable access controls, data practices, backups and security measures for business information.",
      },
      {
        title: "Room to adapt",
        description:
          "Plan for changing customer expectations, new integrations and evolving business needs.",
      },
    ],
    takeaway:
      "Build a digital foundation around business priorities. A practical, well-connected starting point is more useful than adopting tools without a clear purpose.",
  },
  {
    slug: "business-intelligence",
    title: "Turning Business Data into Useful Insights",
    description:
      "See how dashboards, reporting and business intelligence turn operational data into more informed decisions.",
    category: "Business Intelligence",
    readTime: "4 min read",
    showInHub: true,
    content: [
      "Businesses generate information through sales activity, customer interactions, operations and digital channels. Business intelligence helps organise and present relevant information so teams can understand performance, identify patterns and make more informed decisions.",
    ],
    points: [
      {
        title: "Bring relevant data together",
        description:
          "Identify important information sources and understand how data is collected, maintained and accessed.",
      },
      {
        title: "Choose meaningful metrics",
        description:
          "Select measures that connect to business objectives instead of filling dashboards with numbers that do not guide action.",
      },
      {
        title: "Make information easy to understand",
        description:
          "Well-designed dashboards and reports help users interpret trends, compare results and identify areas that need attention.",
      },
      {
        title: "Turn findings into action",
        description:
          "Use insights to ask better questions, investigate performance and evaluate business decisions over time.",
      },
    ],
    takeaway:
      "Business intelligence creates value when reliable data is connected to meaningful questions and used as part of everyday decision-making.",
  },
  {
    slug: "open-plots-and-villas-property-discovery",
    title: "How AI Property Discovery Is Simplifying Real Estate Across India",
    description:
      "Explore how Open Plots & Villas (OPV) connects property buyers, sellers, tenants, promoters, agents, builders, and developers across India with intelligent search and verified listings.",
    category: "PropTech & Real Estate",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "Searching for open plots, villas, apartments, or agricultural land across India often involves scattered listings, unverified details, and slow coordination between buyers and sellers. Modern AI-powered real estate discovery platforms unify listings, location intelligence, and direct enquiries in one experience.",
      "Built by OPV AI Realty Tech, Open Plots & Villas brings property buyers, sellers, tenants, real estate promoters, agents, builders, and developers together in one connected marketplace designed around transparent property discovery.",
    ],
    points: [
      {
        title: "Location-Based Property Discovery",
        description:
          "Help property seekers explore emerging residential and investment corridors by city, locality, connectivity, and growth potential.",
      },
      {
        title: "Verified Listings & Project Clarity",
        description:
          "Organize plot layouts, villa configurations, property specifications, and direct owner or developer contact options clearly in one hub.",
      },
      {
        title: "Intelligent Search & Recommendations",
        description:
          "Surface relevant plots, homes, and land options based on buyer budget, preferred locations, and property requirements.",
      },
      {
        title: "One Ecosystem for Real Estate Participants",
        description:
          "Enable buyers, sellers, tenants, promoters, agents, builders, and developers across India to discover and connect faster.",
      },
    ],
    takeaway:
      "AI-powered real estate discovery turns fragmented property search into a transparent, location-aware digital experience for India's property market.",
  },
  {
    slug: "aarna-growthos-operations-crm",
    title: "Inside AARNA GrowthOS: Unifying Real Estate CRM & Operations",
    description:
      "Discover how AARNA GrowthOS centralizes lead pipelines, workflow automation, channel partner coordination, and real-time operational control for growing real estate businesses.",
    category: "CRM & GrowthOS",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "Real estate developers and growing organizations frequently juggle enquiry spreadsheets, disconnected follow-up trackers, channel partner updates, and manual inventory sheets. When customer and operational tools operate in silos, qualified leads slip through the cracks.",
      "AARNA GrowthOS brings custom CRM pipelines, automated follow-up workflows, channel partner management, and operational analytics into one centralized platform built for structured business growth.",
    ],
    points: [
      {
        title: "Centralized Lead & Enquiry Management",
        description:
          "Capture enquiries from websites, property portals, and campaigns inside one unified pipeline with full interaction history.",
      },
      {
        title: "End-to-End Workflow Automation",
        description:
          "Automate lead assignment, site-visit scheduling, follow-up reminders, and internal operational approvals without manual chasing.",
      },
      {
        title: "Channel Partner & Inventory Visibility",
        description:
          "Give sales teams and channel partners live visibility into available plots, villas, project status, and customer bookings.",
      },
      {
        title: "Centralized Operational Control",
        description:
          "Track team productivity, campaign ROI, and pipeline conversions in real time from a single leadership dashboard.",
      },
    ],
    takeaway:
      "When lead management, automated workflows, and operational intelligence share one GrowthOS, real estate teams convert faster and operate with full visibility.",
  },
  {
    slug: "opv-connect-omnichannel-cpaas",
    title: "OPV Connect CPaaS: Unifying WhatsApp, Smart OTP, SMS & Voice",
    description:
      "Learn how OPV Connect enables businesses, agencies, and SaaS platforms to deliver customer authentication, WhatsApp campaigns, bulk SMS, voice IVR, and email via one multi-tenant CPaaS platform.",
    category: "Omnichannel CPaaS",
    readTime: "5 min read",
    showInHub: true,
    content: [
      "Modern customer journeys depend on instant communication — from login OTP verification and appointment confirmations to WhatsApp broadcasts, automated voice calls, and email notifications. Managing separate communication vendors slows down onboarding, reporting, and delivery reliability.",
      "OPV Connect consolidates omnichannel messaging and user authentication inside a single AI-powered multi-tenant CPaaS platform built for enterprises, startups, CRM providers, and digital agencies.",
    ],
    points: [
      {
        title: "WhatsApp Business API & Campaigns",
        description:
          "Engage customers with verified business messaging, automated alerts, interactive replies, and targeted broadcast campaigns.",
      },
      {
        title: "Smart OTP & Authentication Fallback",
        description:
          "Improve verification success rates by pairing mobile SMS OTP with automatic WhatsApp OTP fallback when messages face carrier delays.",
      },
      {
        title: "Bulk SMS, Voice IVR & Email APIs",
        description:
          "Orchestrate transactional and promotional SMS, cloud telephony, guided IVR menus, and email notifications from one workspace.",
      },
      {
        title: "Multi-Tenant Workspaces, DLT & Webhooks",
        description:
          "Manage multiple client accounts safely with guided DLT onboarding, developer APIs, webhooks, and real-time delivery analytics.",
      },
    ],
    takeaway:
      "Unifying WhatsApp, SMS, Smart OTP, Voice, and Email inside a single CPaaS platform simplifies compliance, boosts OTP reliability, and scales customer engagement.",
  },
];

const HUB_SLUGS = [
  "ai-business",
  "business-automation",
  "connected-systems",
  "seo-aeo-geo",
  "digital-foundation",
  "business-intelligence",
  "open-plots-and-villas-property-discovery",
  "aarna-growthos-operations-crm",
  "opv-connect-omnichannel-cpaas",
] as const;

export const hubInsights: Article[] = HUB_SLUGS.map((slug) =>
  insights.find((item) => item.slug === slug)
).filter((item): item is Article => Boolean(item?.showInHub));
