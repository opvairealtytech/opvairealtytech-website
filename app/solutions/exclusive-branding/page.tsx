import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import SolutionProofSection from "@/app/components/solutions/SolutionProofSection";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  ChevronRight,
  Globe,
  GraduationCap,
  HeartPulse,
  Layers3,
  MapPin,
  Megaphone,
  PenTool,
  Phone,
  Rocket,
  Scale,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Video,
} from "lucide-react";

const SITE_URL = SITE_CONFIG.url;
const PAGE_PATH = "/solutions/exclusive-branding";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "Personal & Corporate Brand Strategy | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "Build Authority. Strengthen Reputation. Shape Influence. Strategic personal, executive and corporate brand strategy, PR, reputation intelligence and media production by OPV AI Realty Tech.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  robots: { index: true, follow: true },
  openGraph: {
    title:
      "Personal & Corporate Brand Strategy | OPV AI Realty Tech",
    description:
      "Build Authority. Strengthen Reputation. Shape Influence. Strategic personal, executive and corporate branding solutions by OPV AI Realty Tech.",
    url: PAGE_PATH,
    siteName: "OPV AI Realty Tech",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const capabilities = [
  {
    number: "01",
    icon: Award,
    title: "Executive & Leadership Branding",
    tagline: "Position Leaders. Establish Authority. Inspire Confidence.",
    description:
      "Build a distinctive executive identity that reflects your leadership, professional achievements, expertise and vision.",
    items: [
      "Chairman, CEO, MD and director branding",
      "Founder and entrepreneur positioning",
      "Executive identity and profile development",
      "Leadership storytelling and communication",
      "LinkedIn executive profile optimization",
      "Executive biographies and professional portfolios",
      "Leadership authority and industry positioning",
      "Executive communication strategy",
    ],
  },
  {
    number: "02",
    icon: UserCheck,
    title: "Personal & Professional Branding",
    tagline: "Turn Your Expertise Into a Recognizable Identity.",
    description:
      "Develop an authentic personal brand that communicates your professional value, individuality and expertise to the right audience.",
    items: [
      "Personal brand discovery and positioning",
      "Professional identity development",
      "Doctor and healthcare professional branding",
      "Legal and financial professional branding",
      "Consultant and industry expert positioning",
      "Author, speaker and educator branding",
      "Actor, artist and creative professional branding",
      "Personal brand messaging and portfolio strategy",
    ],
  },
  {
    number: "03",
    icon: Building2,
    title: "Corporate Brand Strategy & Identity",
    tagline: "Create a Brand That Represents Your Vision.",
    description:
      "Develop a distinctive corporate identity that communicates your organization's purpose, values, market positioning and competitive strengths.",
    items: [
      "Corporate brand strategy and positioning",
      "Brand architecture and development",
      "Brand naming and tagline development",
      "Logo and visual identity systems",
      "Typography and corporate colour systems",
      "Brand guidelines and communication standards",
      "Corporate messaging and value propositions",
      "Brand launch, repositioning and rebranding strategy",
    ],
  },
  {
    number: "04",
    icon: Globe,
    title: "Digital Presence & Brand Visibility",
    tagline: "Be Discoverable. Be Recognizable. Be Relevant.",
    description:
      "Establish a consistent and professional digital presence across the platforms where your audience discovers, evaluates and engages with your brand.",
    items: [
      "Digital brand presence audits",
      "LinkedIn and social media brand positioning",
      "Personal and corporate website strategy",
      "Digital portfolio planning",
      "Professional profile management",
      "Personal and corporate search visibility strategy",
      "Cross-platform brand consistency",
      "Digital communication and audience positioning",
    ],
  },
  {
    number: "05",
    icon: PenTool,
    title: "Thought Leadership & Content Strategy",
    tagline: "Transform Knowledge Into Authority.",
    description:
      "Translate your experience, ideas and professional insights into meaningful content that strengthens credibility and industry recognition.",
    items: [
      "Executive thought leadership strategy",
      "Industry articles and expert insights",
      "LinkedIn leadership content",
      "Professional blogs and opinion pieces",
      "Personal and corporate brand storytelling",
      "Educational and inspirational content",
      "Video scripts and interview preparation",
      "Editorial calendars and publishing strategy",
    ],
  },
  {
    number: "06",
    icon: Megaphone,
    title: "Public Relations & Media Positioning",
    tagline: "Communicate With Purpose. Build Public Credibility.",
    description:
      "Strengthen your public presence through strategic communication, relevant media engagement and professional reputation development.",
    items: [
      "Public relations and communication strategy",
      "Press releases and corporate announcements",
      "Media outreach and relationship development",
      "Interview and podcast outreach",
      "Executive and spokesperson positioning",
      "Professional media kits and press profiles",
      "Public appearance and event promotion",
      "Business launch and milestone communication",
    ],
  },
  {
    number: "07",
    icon: ShieldCheck,
    title: "Reputation Management & Brand Intelligence",
    tagline: "Protect Your Identity. Strengthen Public Trust.",
    description:
      "Understand how your brand is perceived and develop responsible strategies to strengthen credibility, consistency and stakeholder confidence.",
    items: [
      "Online reputation audits",
      "Brand perception and sentiment analysis",
      "Search reputation monitoring",
      "Review and customer feedback management",
      "Reputation response strategy",
      "AI-assisted brand monitoring",
      "Crisis communication planning",
      "Brand performance and reputation reporting",
    ],
  },
  {
    number: "08",
    icon: Video,
    title: "Creative Design & Media Production",
    tagline: "Bring Your Brand Story to Life.",
    description:
      "Translate your identity, message and vision into professional visual and multimedia experiences.",
    items: [
      "Professional brand photography",
      "Personal and corporate brand films",
      "Executive introduction videos",
      "Promotional videos and digital campaigns",
      "Social media reels and short-form content",
      "Corporate brochures and presentations",
      "Brand creatives and marketing collateral",
      "Visual storytelling and creative direction",
    ],
  },
  {
    number: "09",
    icon: Share2,
    title: "Brand Promotion, Influence & Partnerships",
    tagline: "Expand Your Reach. Create Meaningful Connections.",
    description:
      "Build relevant visibility through strategic promotional initiatives, professional networks, partnerships and audience engagement.",
    items: [
      "Personal and corporate brand awareness strategy",
      "Influencer and creator collaborations",
      "Strategic brand partnerships",
      "Industry networking initiatives",
      "Speaking opportunity outreach",
      "Product and business launch promotion",
      "Corporate event branding",
      "Community and audience engagement strategy",
    ],
  },
  {
    number: "10",
    icon: Users,
    title: "Employer & Organizational Branding",
    tagline: "Build a Workplace Identity That Inspires People.",
    description:
      "Develop an organizational brand that reflects your company's culture, leadership, values and employee experience.",
    items: [
      "Employer brand strategy",
      "Corporate culture storytelling",
      "Employee value proposition development",
      "Leadership and internal communication",
      "Recruitment brand positioning",
      "Employee engagement communication",
      "Workplace identity development",
      "Employer branding campaigns and creative assets",
    ],
  },
];

const audiences = [
  {
    icon: Rocket,
    title: "Business Owners & Entrepreneurs",
    description:
      "Founders, startup entrepreneurs, business owners and emerging business leaders seeking distinctive professional identities and stronger market positioning.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Leaders & Executives",
    description:
      "Chairpersons, CEOs, managing directors, directors, senior executives and industry decision-makers seeking stronger leadership visibility and credibility.",
  },
  {
    icon: HeartPulse,
    title: "Doctors & Healthcare Professionals",
    description:
      "Doctors, surgeons, specialists, healthcare practitioners and hospital founders seeking responsible professional communication and credible public identities.",
  },
  {
    icon: Scale,
    title: "Legal & Financial Professionals",
    description:
      "Lawyers, advocates, chartered accountants, financial consultants and independent advisors seeking professional positioning within applicable industry guidelines.",
  },
  {
    icon: GraduationCap,
    title: "Authors, Speakers & Educators",
    description:
      "Authors, motivational speakers, keynote speakers, trainers, coaches and educators seeking to communicate their expertise and expand their professional reach.",
  },
  {
    icon: Sparkles,
    title: "Actors, Artists & Public Personalities",
    description:
      "Actors, entertainers, artists, creators, performers and public personalities seeking distinctive and authentic brand identities.",
  },
  {
    icon: Target,
    title: "Consultants & Industry Experts",
    description:
      "Independent consultants, subject-matter experts, business advisors and thought leaders seeking stronger professional authority.",
  },
  {
    icon: Building2,
    title: "Companies & Institutions",
    description:
      "Startups, SMEs, established enterprises, healthcare organizations, educational institutions and professional firms seeking strategic corporate branding and reputation development.",
  },
];

const frameworkStages = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your journey, expertise, vision, audience, objectives and existing brand perception.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "Define your brand positioning, communication priorities, identity and long-term visibility roadmap.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop a distinctive brand identity, professional messaging and consistent visual communication.",
  },
  {
    number: "04",
    title: "Communicate",
    description:
      "Create meaningful content, leadership narratives and coordinated digital communication.",
  },
  {
    number: "05",
    title: "Amplify",
    description:
      "Expand relevant visibility through strategic promotion, media outreach and audience engagement.",
  },
  {
    number: "06",
    title: "Protect",
    description:
      "Monitor reputation, brand perception and public communication to support long-term credibility.",
  },
  {
    number: "07",
    title: "Evolve",
    description:
      "Measure brand performance, evaluate audience response and continuously refine the strategy.",
  },
];

const whyChooseReasons = [
  "Strategy-first approach to brand development",
  "Personalized solutions aligned with professional and organizational objectives",
  "Integrated technology, creative and communication capabilities",
  "AI-assisted brand intelligence and reputation monitoring",
  "Industry-specific positioning and communication strategies",
  "Consistent brand experiences across multiple platforms",
  "Measurable objectives and transparent performance reporting",
  "Long-term focus on credibility, authenticity and sustainable brand growth",
];

const faqs = [
  {
    question:
      "What is included in Personal & Corporate Brand Strategy?",
    answer:
      "Our Personal & Corporate Brand Strategy service integrates executive and leadership branding, personal and professional positioning, corporate brand strategy and visual identity, digital visibility, thought leadership content, public relations, reputation intelligence, creative media production, strategic partnerships and employer branding.",
  },
  {
    question:
      "How does executive branding differ from corporate branding?",
    answer:
      "Executive branding focuses on positioning founders, chairpersons, CEOs, managing directors and senior leaders as credible industry voices, while corporate branding shapes the organization's positioning, naming, visual identity, messaging and employer reputation.",
  },
  {
    question:
      "Who can benefit from Personal & Corporate Brand Strategy?",
    answer:
      "We work with business owners, founders, corporate executives, doctors and healthcare professionals, legal and financial professionals, authors, speakers, educators, actors, artists, independent consultants, startups, SMEs and enterprise institutions.",
  },
  {
    question:
      "Why do you use a seven-stage Strategic Branding Framework?",
    answer:
      "Discover, Strategize, Build, Communicate, Amplify, Protect and Evolve ensure branding is treated as a continuous process—establishing positioning, launching consistent assets, monitoring reputation and refining performance over time.",
  },
  {
    question:
      "Can you build branding for professionals in regulated fields like healthcare, law or finance?",
    answer:
      "Yes. We develop responsible, factual professional positioning, profiles and educational content tailored to doctors, advocates, chartered accountants, financial advisors and healthcare institutions within applicable industry guidelines.",
  },
  {
    question:
      "Do you support LinkedIn executive optimization and thought leadership content?",
    answer:
      "Yes. Our capabilities include LinkedIn executive profile optimization, leadership storytelling, industry articles, professional blogs, video scripts, interview preparation and structured editorial publishing calendars.",
  },
  {
    question:
      "How do you monitor and protect online brand reputation?",
    answer:
      "We conduct online reputation audits, analyze brand perception and sentiment, monitor search reputation, manage review feedback workflows, provide AI-assisted brand monitoring and prepare crisis communication plans.",
  },
  {
    question:
      "Do you also handle brand photography, corporate films and media production?",
    answer:
      "Yes. Our creative design and media production capability covers professional brand photography, personal and corporate brand films, executive introduction videos, reels, brochures, presentations and marketing collateral.",
  },
  {
    question:
      "How does branding connect with OPV AI Realty Tech's technology solutions?",
    answer:
      "Brand strategy integrates directly with our website and mobile development, SEO/AEO/GEO growth marketing, CRM engagement, OPV Connect omnichannel communication, AI automation and business intelligence capabilities.",
  },
  {
    question:
      "How can we schedule a brand strategy consultation?",
    answer:
      "Visit our contact page to share whether you are looking for personal, executive or corporate brand strategy, along with your goals and timeline, and our team will arrange a tailored consultation.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en-IN",
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      about: { "@id": `${PAGE_URL}#service` },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Personal & Corporate Brand Strategy",
      serviceType:
        "Personal, Executive and Corporate Brand Strategy, PR & Reputation Management",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "State", name: "Telangana" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Brand Strategy & Development Capabilities",
        itemListElement: capabilities.map((item) => ({
          "@type": "OfferCatalog",
          name: item.title,
          description: item.description,
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Solutions",
          item: `${SITE_URL}/solutions`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Personal & Corporate Brand Strategy",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function PersonalCorporateBrandStrategyPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">
      <JsonLd data={structuredData} />

      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-[#647586]">
              <li>
                <Link href="/" className="hover:text-[#075B3B]">
                  Home
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3 w-3" />
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="hover:text-[#075B3B]"
                >
                  Solutions
                </Link>
              </li>
              <li>
                <ChevronRight className="h-3 w-3" />
              </li>
              <li
                aria-current="page"
                className="font-semibold text-[#075B3B]"
              >
                Personal &amp; Corporate Brand Strategy
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <Sparkles className="h-4 w-4" />
                OPV AI REALTY TECH · SERVICE 10
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                Personal &amp; Corporate
                <span className="block text-[#075B3B]">
                  Brand Strategy
                </span>
                <span className="mt-3 block text-2xl font-bold text-[#526577] sm:text-3xl">
                  Build Authority. Strengthen Reputation. Shape Influence.
                </span>
              </h1>

              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#98732F]">
                Identity • Authority • Reputation • Influence
              </p>

              <p className="mt-4 max-w-2xl text-base font-bold text-[#263C50] sm:text-lg">
                Build a Distinctive Identity. Establish Authority. Earn Lasting Trust.
              </p>

              <p className="mt-4 max-w-2xl text-base leading-8 text-[#526577]">
                Your brand is more than a name, logo or digital profile. It
                represents your identity, expertise, values, credibility and
                the trust you inspire.
              </p>

              <p className="mt-4 max-w-2xl leading-8 text-[#526577]">
                At OPV AI Realty Tech Private Limited, we deliver strategic
                personal, executive and corporate branding solutions designed
                to help individuals and organizations establish distinctive
                identities, communicate their value and build meaningful
                public visibility.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Build Your Brand
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#capabilities"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  Explore Capabilities
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 text-[#075B3B]" />
                Madhapur, Hyderabad · Serving clients across India
              </p>
            </div>

            {/* BRAND STRATEGY OVERVIEW CARD */}
            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    Personal &amp; Corporate Brand Strategy
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold">
                    Four Pillars of Brand Authority
                  </h2>
                </div>
                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <Award className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: UserCheck,
                    title: "Identity",
                    description:
                      "Executive, personal and corporate visual identity systems and market positioning",
                  },
                  {
                    icon: PenTool,
                    title: "Authority",
                    description:
                      "Thought leadership, editorial content and credible industry narratives",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Reputation",
                    description:
                      "Online reputation audits, sentiment intelligence and proactive trust building",
                  },
                  {
                    icon: Megaphone,
                    title: "Influence",
                    description:
                      "Public relations, media outreach, brand films and strategic partnerships",
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;

                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4"
                    >
                      <div className="rounded-xl bg-[#F0F6F1] p-2.5 text-[#075B3B]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-extrabold">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-[#526577]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0F6F1] p-4">
                <Sparkles className="h-5 w-5 shrink-0 text-[#075B3B]" />
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#075B3B]">
                  Identity • Authority • Reputation • Influence
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Strategic Brand Development
            </p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Build a Distinctive Identity.
              <span className="block text-[#075B3B]">
                Establish Authority. Earn Lasting Trust.
              </span>
            </h2>
            <p className="mt-4 leading-8 text-[#526577]">
              By combining strategic brand consulting, creative storytelling,
              digital technology, public relations and reputation intelligence,
              we help transform professional expertise and organizational vision
              into recognizable, credible and consistent brands.
            </p>
            <p className="mt-4 leading-8 text-[#526577]">
              From emerging entrepreneurs to established business leaders,
              professionals and enterprises, we provide integrated branding
              solutions aligned with your ambitions, audience and long-term
              objectives.
            </p>
          </div>

          <div className="rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#075B3B]">
              <Layers3 className="h-5 w-5" />
            </div>

            <h3 className="mt-4 text-2xl font-extrabold">
              Clear Positioning Across Every Touchpoint
            </h3>

            <p className="mt-4 leading-8 text-[#526577]">
              Effective brand strategy connects who you are, how you communicate
              and how stakeholders experience your presence online and offline.
            </p>

            <ul className="mt-4 space-y-3.5">
              {[
                "Executive, founder and leadership positioning",
                "Distinctive personal and corporate visual identity",
                "Thought leadership, PR and media credibility",
                "AI-assisted reputation monitoring and intelligence",
                "Integrated creative production and employer branding",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#075B3B]" />
                  <span className="text-sm font-medium leading-7">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10 CAPABILITIES */}
      <section
        id="capabilities"
        className="scroll-mt-24 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Our Brand Strategy &amp; Development Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              10 Integrated Capabilities for Personal &amp; Corporate Brands
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Comprehensive brand consulting, identity design, thought
              leadership, public relations, reputation intelligence and creative
              media solutions under one roof.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {capabilities.map((cap) => {
              const Icon = cap.icon;

              return (
                <article
                  key={cap.number}
                  className="flex flex-col rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-black text-[#C6A052]">
                      {cap.number}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-[#263C50]">
                    {cap.title}
                  </h3>

                  <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                    {cap.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-[#526577]">
                    {cap.description}
                  </p>

                  <ul className="mt-4 grid gap-x-4 gap-y-2.5 border-t border-[#E5E9E3] pt-5 sm:grid-cols-2">
                    {cap.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-5 text-[#526577]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Who We Work With
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Tailored for Leaders, Professionals &amp; Organizations
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              From individual subject-matter experts and public leaders to
              growth-stage companies and established institutions.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <article
                  key={audience.title}
                  className="flex flex-col rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5 transition hover:border-[#075B3B]/30 hover:bg-white hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-extrabold">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#526577]">
                    {audience.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7-STAGE STRATEGIC BRANDING FRAMEWORK */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Our Strategic Branding Framework
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              A Continuous 7-Stage Brand Growth Process
            </h2>
            <p className="mt-4 text-sm font-bold tracking-wide text-[#98732F]">
              Discover → Strategize → Build → Communicate → Amplify → Protect → Evolve
            </p>
          </div>

          <figure className="mx-auto mb-6 max-w-3xl rounded-3xl border border-[#E5E9E3] bg-white p-3 shadow-sm sm:p-5">
            <div className="sm:hidden">
              <div className="rounded-2xl bg-[#075B3B] px-4 py-3 text-center text-white">
                <p className="text-sm font-extrabold">OPV AI</p>
                <p className="mt-1 text-xs font-semibold text-[#E9CF91]">
                  Brand Strategy Growth Framework
                </p>
              </div>
              <ol
                aria-label="Seven-stage brand strategy framework"
                className="mt-3 grid grid-cols-2 gap-2"
              >
                {frameworkStages.map((stage) => (
                  <li
                    key={stage.number}
                    className="flex items-center gap-2 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] px-3 py-2.5"
                  >
                    <span className="text-[10px] font-extrabold text-[#98732F]">
                      {stage.number}
                    </span>
                    <span className="text-xs font-bold text-[#075B3B]">
                      {stage.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <svg
              viewBox="0 0 760 760"
              role="img"
              aria-labelledby="brand-framework-title brand-framework-description"
              className="hidden h-auto w-full sm:block"
            >
              <title id="brand-framework-title">
                OPV AI Brand Strategy Growth Framework
              </title>
              <desc id="brand-framework-description">
                A continuous seven-stage cycle: Discover, Strategize, Build,
                Communicate, Amplify, Protect and Evolve.
              </desc>

              <circle
                cx="380"
                cy="380"
                r="258"
                fill="none"
                stroke="#C6A052"
                strokeWidth="4"
              />

              <circle
                cx="380"
                cy="380"
                r="145"
                fill="#075B3B"
                stroke="#C6A052"
                strokeWidth="5"
              />

              <text
                x="380"
                y="355"
                textAnchor="middle"
                fill="white"
                fontSize="30"
                fontWeight="800"
              >
                OPV AI
              </text>
              <text
                x="380"
                y="400"
                textAnchor="middle"
                fill="white"
                fontSize="25"
                fontWeight="600"
              >
                Brand Strategy
              </text>
              <text
                x="380"
                y="440"
                textAnchor="middle"
                fill="#E9CF91"
                fontSize="22"
                fontWeight="600"
              >
                Growth Framework
              </text>

              {[
                { label: "Discover", x: 283, y: 56 },
                { label: "Strategize", x: 486, y: 152 },
                { label: "Build", x: 535, y: 350 },
                { label: "Communicate", x: 394, y: 548 },
                { label: "Amplify", x: 172, y: 548 },
                { label: "Protect", x: 31, y: 350 },
                { label: "Evolve", x: 80, y: 152 },
              ].map((stage) => (
                <g key={stage.label}>
                  <rect
                    x={stage.x}
                    y={stage.y}
                    width="194"
                    height="80"
                    rx="18"
                    fill="#075B3B"
                    stroke="#C6A052"
                    strokeWidth="2"
                  />
                  <text
                    x={stage.x + 97}
                    y={stage.y + 48}
                    textAnchor="middle"
                    fill="white"
                    fontSize="21"
                    fontWeight="700"
                  >
                    {stage.label}
                  </text>
                </g>
              ))}
            </svg>
            <figcaption className="mt-2 hidden text-center text-xs text-[#647586] sm:block">
              OPV AI — Seven-stage strategic brand development lifecycle
            </figcaption>
          </figure>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {frameworkStages.map((stage) => (
              <li
                key={stage.number}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >
                <span className="text-3xl font-black text-[#C6A052]">
                  {stage.number}
                </span>
                <h3 className="mt-5 text-lg font-extrabold">
                  {stage.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY CHOOSE OPV AI REALTY TECH */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Why Choose OPV AI Realty Tech?
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Strategy, Creativity &amp; Reputation Intelligence Combined
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseReasons.map((reason) => (
              <div
                key={reason}
                className="flex items-start gap-3 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#075B3B]" />
                <p className="text-sm font-semibold leading-7 text-[#263C50]">
                  {reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SolutionProofSection
        eyebrow="Strategic Clarity"
        heading="Brand Strategy vs. Performance Digital Marketing"
        subheading="Personal & Corporate Brand Strategy defines market authority, executive credibility, and narrative positioning—complementing rather than duplicating paid ads or technical SEO."
        cards={[
          {
            number: "01",
            badge: "Brand Strategy",
            title: "Executive & Corporate Positioning",
            description:
              "Defines who your leadership and organization stand for before a single campaign or sales call begins.",
            points: [
              "Founder & CXO LinkedIn / speaking narrative architecture",
              "Corporate visual identity, tone & pitch-deck alignment",
              "Long-term reputation & stakeholder trust assets",
            ],
          },
          {
            number: "02",
            badge: "Digital Growth",
            title: "Performance Marketing & Search Capture",
            description:
              "Handled by our Digital Marketing & Revenue Growth practice to capture active demand.",
            points: [
              "Technical SEO, AEO, GEO & search landing pages",
              "Google Ads, Meta Ads & funnel conversion testing",
              "Direct CRM lead generation & cost-per-lead tracking",
            ],
          },
          {
            number: "03",
            badge: "Combined Impact",
            title: "Why Both Work Together",
            description:
              "Strong executive credibility lowers B2B sales friction when prospects research your founders after seeing a campaign.",
            points: [
              "Consistent entity signals across web, press & search",
              "Higher enterprise buyer confidence in proposals",
              "Unified brand voice across products and leadership",
            ],
          },
        ]}
      />

      {/* FAQs */}
      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Personal &amp; Corporate Brand Strategy FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl text-[#075B3B] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-5 border-t border-[#E5E9E3] pt-5 text-sm leading-8 text-[#526577]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#075B3B] py-8 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Sparkles className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Your Reputation Deserves a Strategy.
            <span className="mt-2 block text-[#E9CF91]">
              Your Brand Deserves a Vision.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Whether you are building your first professional identity,
            strengthening your executive presence, expanding your business
            visibility or transforming your organization&apos;s public image,
            OPV AI Realty Tech helps you communicate your value with clarity,
            consistency and purpose.
          </p>

          <p className="mt-4 text-lg font-bold text-white">
            Let&apos;s Build a Brand That Represents You.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Build Your Brand
              <ArrowRight className="h-4 w-4" />
            </Link>
            <CalendlyButton
              label="Schedule a Brand Strategy Consultation"
              variant="dark-surface"
            />
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.displayPhone}
            </a>
          </div>

          <p className="mt-4 text-xs tracking-widest text-white/65">
            OPV AI REALTY TECH PRIVATE LIMITED
          </p>
          <p className="mt-2 text-sm font-medium text-white/80">
            Build Smarter • Automate Better • Grow Faster
          </p>
          <p className="mt-2 text-xs text-[#E9CF91]">
            www.opvairealtytech.com
          </p>
        </div>
      </section>
    </main>
  );
}
