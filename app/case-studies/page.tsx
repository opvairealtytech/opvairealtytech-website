import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Code2,
  Layers3,
  Smartphone,
  Sparkles,
  TrendingUp,
  CheckCircle2,
  Rocket,
} from "lucide-react";

// ==========================================
// SEO METADATA
// ==========================================

const siteUrl = SITE_CONFIG.url;

export const metadata: Metadata = {
  title: {
    absolute:
      "Projects & Technology Initiatives | OPV AI Realty Tech",
  },
  description:
    "Explore OPV AI Realty Tech projects and technology initiatives, including the OPV mobile app, Open Plots & Villas, AARNA GrowthOS, custom software development and digital business solutions.",
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Projects & Technology Initiatives | OPV AI Realty Tech",
    description:
      "Discover our live digital platforms, business technology initiatives and software development capabilities.",
    url: "/case-studies",
    type: "website",
  },
};

// ==========================================
// PROJECT DATA
// ==========================================

const projects = [
  {
    number: "01",
    ownership: "OPV Product Platform",
    client: "OPV AI Realty Tech (Flagship PropTech)",
    category: "Real Estate Technology",
    status: "Live Platform",
    title: "Open Plots & Villas",
    description:
      "An AI-powered real estate discovery portal connecting buyers, property owners, builders, developers and property professionals through a digital property ecosystem.",
    challenge:
      "Property seekers and real estate professionals face fragmented listings and slow coordination across plots, villas, apartments, and agricultural land.",
    solution:
      "Engineered a dedicated real estate discovery platform featuring structured listings, location search, filtering, direct enquiries, and AI-assisted digital experiences.",
    stack: "Next.js, Cloud APIs, AI Calling & Search Workflows",
    modulesDelivered:
      "Location discovery, property category catalogs, buyer-seller enquiry routing, AI calling workflows",
    services: [
      "Web Development",
      "Real Estate Technology",
      "AI Integration",
    ],
    capabilities: [
      "Property Discovery Portals",
      "Search & Map Filtering",
      "Buyer & Seller Enquiries",
      "AI-Assisted Real Estate UX",
    ],
    href: "https://www.openplotsandvillas.com",
    imageSrc: "/images/opv-website-preview.png",
    imageContain: false,
    icon: Building2,
    featured: true,
  },
  {
    number: "02",
    ownership: "Client Implementation",
    client: "Aarna Infra Developers",
    category: "SaaS & Business Systems",
    status: "Implemented & Deployed",
    title: "AARNA GrowthOS",
    description:
      "An integrated real estate CRM and operations management system connecting lead pipelines, site visits, channel partners, and management reporting.",
    challenge:
      "Disconnected sales trackers, manual spreadsheet updates, and fragmented channel partner workflows slow down real estate conversions.",
    solution:
      "Delivered a centralized real estate CRM and GrowthOS unifying enquiry capture, automated follow-ups, partner coordination, and live operational dashboards.",
    stack: "Full-Stack Web Platform, Role-Based CRM APIs & Analytics",
    modulesDelivered:
      "Leads, projects, site visits, sales, payments, and channel partner commissions",
    services: [
      "SaaS Solutions",
      "Business Systems",
      "Product Strategy",
    ],
    capabilities: [
      "Sales & Lead Management",
      "Business Workflows",
      "Performance Reporting",
      "Connected Operations",
    ],
    href: "https://www.aarnainfradevelopers.in/",
    imageSrc: "/images/aarna-crm-preview.png",
    imageContain: false,
    icon: Layers3,
    featured: false,
  },
  {
    number: "03",
    ownership: "OPV Product Platform",
    client: "OPV AI Realty Tech (Google Play)",
    category: "Mobile App & Real Estate Technology",
    status: "Live Android App",
    title: "OPV Mobile App",
    description:
      "An Android real estate app for discovering residential and commercial plots, villas, apartments and agricultural land, with location search, property details and direct enquiries.",
    challenge:
      "Property seekers need a fast mobile interface to explore varied property categories, save shortlisted options, and contact owners directly.",
    solution:
      "Published the OPV Android application on Google Play with location-based search, structured listing photos and details, saved favourites, and direct contact.",
    stack: "Android Mobile App, REST APIs & Property Search Backend",
    modulesDelivered:
      "Location search, category filtering, listing media galleries, saved favourites, owner contact",
    services: [
      "Android App Development",
      "Real Estate Technology",
      "Property Discovery",
    ],
    capabilities: [
      "Search Properties by Location",
      "Residential & Commercial Listings",
      "Property Photos & Details",
      "Saved Favourites & Owner Contact",
    ],
    href: "https://play.google.com/store/apps/details?id=com.openplotsandvillas.opvapp",
    imageSrc: "/images/opv-mobile-preview.png",
    imageContain: false,
    icon: Smartphone,
    featured: false,
  },
  {
    number: "04",
    ownership: "Client Implementation",
    client: "Aarna Infra Developers",
    category: "Real Estate Website & Property Discovery",
    status: "Live Client Platform",
    title: "Aarna Infra Developers",
    description:
      "A property website helping buyers explore open plots, farm lands, villas and apartments around Hyderabad, review location information and contact the property team.",
    challenge:
      "Property buyers need a clear online showcase to compare residential layouts, inspect project locations, and submit direct enquiries into the sales pipeline.",
    solution:
      "Built a responsive property discovery experience presenting property categories, location guides, and direct CRM enquiry paths.",
    stack: "Responsive Web Platform, SEO Architecture & CRM Integration",
    modulesDelivered:
      "Project showcases, location guides, category filtering, direct CRM lead capture",
    services: [
      "Website Development",
      "Real Estate Technology",
      "Responsive Web Experience",
    ],
    capabilities: [
      "Property Categories & Listings",
      "Location-Based Discovery",
      "Property Information & Enquiries",
      "Responsive Browsing",
    ],
    href: "https://www.aarnainfradevelopers.com/",
    imageSrc: "/images/aarna-infra-preview.png",
    imageContain: false,
    icon: Building2,
    featured: false,
  },
  {
    number: "05",
    ownership: "Custom Engineering Practice",
    client: "Enterprise & Growth Organizations",
    category: "Business & Digital Solutions",
    status: "Custom Delivery",
    title: "Custom Digital Platforms",
    description:
      "Business-focused websites, applications and digital platforms designed around specific operational requirements and customer experiences.",
    challenge:
      "Organizations outgrow generic spreadsheets and disconnected tools when customer portals, approvals, and integrations require tailored logic.",
    solution:
      "Our custom engineering combines responsive interfaces, API integration, and workflow automation to deliver maintainable operational platforms.",
    stack: "Next.js / React, Cloud APIs, Custom CRM/ERP Integrations",
    modulesDelivered:
      "Role-based portals, approval workflows, automated notifications, reporting dashboards",
    services: [
      "Frontend Engineering",
      "Web Applications",
      "UI/UX",
    ],
    capabilities: [
      "Responsive User Interfaces",
      "Role-Based Customer Portals",
      "Workflow & Process Design",
      "System & API Connectivity",
    ],
    href: "/contact",
    imageSrc: "/images/custom-solutions-preview.png",
    imageContain: true,
    icon: Code2,
    featured: false,
  },
];

// ==========================================
// TECHNOLOGY CAPABILITIES
// ==========================================

const benefits = [
  {
    icon: Sparkles,
    title: "AI & Intelligent Solutions",
    description:
      "Explore AI-powered applications, intelligent automation and connected business experiences.",
  },
  {
    icon: Code2,
    title: "Custom Software Engineering",
    description:
      "Modern applications designed around real business requirements and user needs.",
  },
  {
    icon: TrendingUp,
    title: "Business Growth",
    description:
      "Digital solutions designed to support customer engagement and operational efficiency.",
  },
  {
    icon: Smartphone,
    title: "Responsive Experiences",
    description:
      "Digital products designed for desktop, tablet and mobile users.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Discover business goals, requirements and user needs.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Define the solution, technology and development roadmap.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Design, develop and test the digital experience.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Deploy, review and continuously improve the product.",
  },
];

const faqs = [
  {
    q: "What types of projects does OPV AI Realty Tech develop?",
    a: "We work across AI solutions, custom software engineering, web applications, SaaS platforms, real estate technology and digital business solutions.",
  },
  {
    q: "Does OPV AI Realty Tech provide custom software development?",
    a: "Yes. We develop custom digital products and software solutions based on business requirements, project scope and technology needs.",
  },
  {
    q: "Can you develop real estate technology platforms?",
    a: "Yes. Our technology capabilities include property discovery portals, real estate web applications, CRM solutions and business automation systems.",
  },
  {
    q: "How can I start a project with OPV AI Realty Tech?",
    a: "Contact our team through the contact page to discuss your business requirements, project goals and suitable development approach.",
  },
];

// ==========================================
// STRUCTURED DATA
// ==========================================

const caseStudySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/case-studies/#webpage`,
      name: "Projects & Technology Initiatives | OPV AI Realty Tech",
      url: `${siteUrl}/case-studies`,
      description:
        "Digital platforms, technology initiatives and custom development capabilities of OPV AI Realty Tech Private Limited.",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      breadcrumb: {
        "@id": `${siteUrl}/case-studies#breadcrumb`,
      },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.title,
          url: project.href.startsWith("http")
            ? project.href
            : `${siteUrl}/case-studies#projects`,
        })),
      },
    },
    buildBreadcrumbSchema(
      [
        { name: "Home", item: "/" },
        { name: "Case Studies", item: "/case-studies" },
      ],
      `${siteUrl}/case-studies#breadcrumb`
    ),
    buildFaqSchema(faqs),
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">

      <JsonLd data={caseStudySchema} />

      {/* ======================================
          01 — HERO
      ====================================== */}

      <section className="relative overflow-hidden border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Case Studies
            </span>
          </nav>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#075B3B]">
            <Sparkles className="h-4 w-4" />
            Our Work &amp; Expertise
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
            Turning Ideas Into
            <span className="block text-[#075B3B]">
              Digital Solutions.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
            Explore the digital platforms, technology
            initiatives and software development
            capabilities behind OPV AI Realty Tech.
            Discover how business requirements can
            be translated into practical digital solutions.
          </p>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Explore Our Projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:gap-5 border-t border-[#E5E9E3] pt-5 sm:grid-cols-4">
            {[
              ["01", "Live Platform"],
              ["AI", "Technology Focus"],
              ["Web", "Digital Engineering"],
              ["360°", "Business Solutions"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-extrabold text-[#075B3B]">
                  {value}
                </p>

                <p className="mt-2 text-xs text-[#647586]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          02 — INTRODUCTION
      ====================================== */}

      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2 lg:items-end">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Technology in Action
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
              Building Digital Experiences That Solve Business Challenges
            </h2>
          </div>

          <p className="text-sm leading-8 text-[#526577] sm:text-base">
            Every digital project starts with understanding
            a business requirement. Our approach combines
            technology, product thinking and user-focused
            design to create practical digital experiences.
            Explore our selected platforms and capabilities.
          </p>
        </div>
      </section>

      {/* ======================================
          03 — PROJECT SHOWCASE
      ====================================== */}

      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-12 sm:px-10 sm:pb-14"
      >
        <div id="product-case-studies" className="scroll-mt-28" />
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Selected Work
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Our Projects &amp; Initiatives
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[#526577]">
            Explore our technology projects, digital
            platforms and business development capabilities.
          </p>
        </div>

        <div className="space-y-7">
          {projects.map((project) => {
            const Icon = project.icon;
            const isExternal = project.href.startsWith("http");

            return (
              <article
                key={project.number}
                className="group overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white transition duration-300 hover:border-[#075B3B]/25 hover:shadow-[0_20px_50px_rgba(38,60,80,0.06)]"
              >
                <div className="grid lg:grid-cols-2">

                  {/* PROJECT VISUAL */}

                  <div className="flex flex-col justify-between gap-3 overflow-hidden bg-gradient-to-br from-[#F8F6F0] via-[#F5F3ED] to-[#F0F6F1] p-4 sm:p-5">
                    <div className="w-full rounded-2xl border-2 border-[#E5E9E3] bg-white p-4 shadow-[0_20px_60px_rgba(38,60,80,0.08)] sm:p-5">
                      <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#F0F6F1] to-[#DCE6E0] text-[#075B3B]">
                            <Icon className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="text-base font-extrabold text-[#263C50]">
                              {project.title}
                            </p>

                            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#647586]">
                              {project.status}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full bg-[#F0F6F1] px-3 py-1.5 text-xs font-extrabold text-[#075B3B]">
                          {project.number}
                        </span>
                      </div>

                      {/* SCREENSHOT PREVIEW */}

                      <div className="mt-4">
                        <div className="relative overflow-hidden rounded-2xl border-2 border-[#E5E9E3] bg-white shadow-lg">
                          <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
                            <Image
                              src={project.imageSrc}
                              alt={`${project.title} Preview`}
                              fill
                              className={
                                project.imageContain
                                  ? "rounded-2xl object-contain p-4"
                                  : "rounded-2xl object-cover"
                              }
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1920px"
                              priority={project.number === "01"}
                              unoptimized={true}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[#E5E9E3] pt-3.5">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#647586]">
                          OPV AI REALTY TECH
                        </span>

                        <CheckCircle2 className="h-5 w-5 text-[#075B3B]" />
                      </div>
                    </div>

                    {/* CATEGORY & VISIT PLATFORM BOXES SIDE BY SIDE */}

                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="rounded-lg border border-[#E5E9E3] bg-white px-3.5 py-2 shadow-sm">
                        <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#075B3B]">
                          {project.category}
                        </span>
                      </div>

                      <Link
                        href={project.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#075B3B] bg-[#075B3B] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-[#06472F]"
                      >
                        {isExternal ? "Visit Platform" : "Discuss Project"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* PROJECT DETAILS */}

                  <div className="flex flex-col justify-center p-4 sm:p-5">

                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                      <span>{project.number}</span>
                      <span className="h-px w-8 bg-[#C6A052]" />
                      <span>{project.category}</span>
                      <span className="ml-auto rounded-full border border-[#075B3B]/20 bg-[#F0F6F1] px-3 py-1 text-[10px] font-bold text-[#075B3B]">
                        {project.ownership}
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold text-[#647586]">
                      Client / Entity: <span className="text-[#263C50]">{project.client}</span>
                    </p>

                    <p className="mt-4 text-sm leading-7 text-[#526577]">
                      {project.description}
                    </p>

                    <div className="mt-4 space-y-4">

                      <div>
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#263C50]">
                          Business Challenge
                        </h4>

                        <p className="mt-1.5 text-sm leading-6 text-[#526577]">
                          {project.challenge}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#263C50]">
                          Solution Delivered
                        </h4>

                        <p className="mt-1.5 text-sm leading-6 text-[#526577]">
                          {project.solution}
                        </p>
                      </div>

                      <div className="grid gap-3 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:grid-cols-2">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#075B3B]">
                            Modules Delivered
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#526577]">
                            {project.modulesDelivered}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#075B3B]">
                            Architecture &amp; Status
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#526577]">
                            {project.stack} &bull; <strong className="text-[#263C50]">{project.status}</strong>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-[#263C50]">
                        Core Capabilities
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.capabilities.map((capability) => (
                          <span
                            key={capability}
                            className="rounded-full border border-[#E5E9E3] bg-[#F8F6F0] px-3 py-2 text-[11px] font-semibold text-[#526577]"
                          >
                            {capability}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ======================================
          04 — TECHNOLOGY CAPABILITIES
      ====================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Our Expertise
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Technology Capabilities Behind Our Projects
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#526577]">
              We combine modern development technologies
              and business-focused thinking to create
              useful digital solutions.
            </p>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/25 hover:shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-4 text-base font-extrabold text-[#263C50]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          05 — DEVELOPMENT PROCESS
      ====================================== */}

      <section className="mx-auto max-w-7xl px-6 py-8 sm:px-10">

        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            How We Work
          </p>

          <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            From Business Challenge to Digital Solution
          </h2>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <article
              key={step.number}
              className="border-l-2 border-[#C6A052] pl-6"
            >
              <span className="text-sm font-extrabold text-[#075B3B]">
                {step.number}
              </span>

              <h3 className="mt-4 text-xl font-extrabold text-[#263C50]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#526577]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ======================================
          06 — FREQUENTLY ASKED QUESTIONS
      ====================================== */}

      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">

          <div className="text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Questions About Our Projects
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-[#E5E9E3] bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#263C50] [&::-webkit-details-marker]:hidden">
                  {faq.q}

                  <span
                    aria-hidden="true"
                    className="text-xl text-[#075B3B] transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="mt-4 text-sm leading-7 text-[#526577]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================
          07 — FINAL CTA
      ====================================== */}

      <section className="bg-white px-6 py-8 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-5 py-7 text-center sm:px-8">

          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#075B3B]">
            <Rocket className="h-5 w-5" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-5xl">
            Have an Idea?
            <span className="block text-[#075B3B]">
              Let&apos;s Build It Together.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-[#526577] sm:text-base">
            Partner with OPV AI Realty Tech to plan,
            design and develop digital solutions
            that support your business goals.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Discuss Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="card-outline"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
