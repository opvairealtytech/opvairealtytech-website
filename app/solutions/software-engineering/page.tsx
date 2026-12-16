import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import { buildFaqSchema } from "@/lib/schema";
import SolutionProofSection from "@/app/components/solutions/SolutionProofSection";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Building2,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  Layers3,
  MapPin,
  Phone,
  RefreshCw,
  Rocket,
  Settings,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const SITE_URL = SITE_CONFIG.url;
const PAGE_PATH = "/solutions/software-engineering";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "Software & Product Engineering Services in Hyderabad | OPV AI";

const PAGE_DESCRIPTION =
  "Design and engineer reliable, scalable and customized software solutions aligned with business objectives — custom software, enterprise apps, digital product engineering, startup MVPs, architecture, APIs, modernization, QA, and support.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Software development company in Hyderabad",
    "Custom software development Hyderabad",
    "Software & product engineering services",
    "Enterprise application development Hyderabad",
    "Startup MVP development",
    "Custom business software",
    "API development and third-party integration",
    "Backend development services",
    "Database engineering",
    "Legacy software modernization",
    "Software architecture consulting",
    "Software testing and quality assurance",
    "Software maintenance and support",
    "Digital product engineering",
    "OPV AI Realty Tech",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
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

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Design and build bespoke software solutions tailored directly to your proprietary workflows, operational rules, and long-term business goals.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Enterprise Application Development",
    description:
      "Engineer dependable, role-based internal and multi-department enterprise applications capable of supporting complex organizational scale.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Digital Product Engineering",
    description:
      "Full-lifecycle engineering taking commercial digital products from initial concept and domain modeling through iterative release.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Startup MVP Development",
    description:
      "Rapidly launch production-ready Minimum Viable Products structured for early market validation, user feedback, and clean future expansion.",
  },
  {
    number: "05",
    icon: Database,
    title: "Software Architecture & Consulting",
    description:
      "Strategic technical guidance covering modular system design, scalability planning, data structuring, and product roadmapping.",
  },
  {
    number: "06",
    icon: Braces,
    title: "API Development & Integration",
    description:
      "Engineer dependable internal and partner APIs enabling structured communication, authorization, and data exchange across applications.",
  },
  {
    number: "07",
    icon: Workflow,
    title: "Third-Party System Integration",
    description:
      "Connect external CRM, ERP, payment, messaging, and operational software seamlessly into unified, automated business workflows.",
  },
  {
    number: "08",
    icon: RefreshCw,
    title: "Legacy Software Modernization",
    description:
      "Upgrade aging software platforms to improve speed, reliability, maintainability, and compatibility with modern business tools.",
  },
  {
    number: "09",
    icon: ShieldCheck,
    title: "Software Testing & Quality Assurance",
    description:
      "Structured functional, integration, reliability, and usability testing ensuring dependable production performance before every launch.",
  },
  {
    number: "10",
    icon: Settings,
    title: "Software Maintenance & Support",
    description:
      "Ongoing monitoring, troubleshooting, performance tuning, enhancements, and dependable long-term technical support.",
  },
];

const productTypes = [
  "Business management software",
  "Customer and partner portals",
  "Real estate platforms",
  "E-commerce applications",
  "Booking and appointment systems",
  "Internal business applications",
  "Sales and operations dashboards",
  "Workflow management systems",
];

const benefits = [
  {
    title: "Designed Around Your Business",
    description:
      "Software scope and functionality are shaped around your actual business requirements.",
  },
  {
    title: "Connected Systems",
    description:
      "Applications can integrate with relevant APIs, databases and third-party services.",
  },
  {
    title: "Scalable Architecture",
    description:
      "Technical decisions consider maintainability and potential future product growth.",
  },
  {
    title: "User-Focused Design",
    description:
      "Clear interfaces and user journeys help make applications easier to understand and use.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your idea, business objectives, users and project requirements.",
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "Define features, user journeys, application structure and technical scope.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build the agreed application features and required integrations.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Review functionality, usability, compatibility and quality requirements.",
  },
  {
    number: "05",
    title: "Launch & Evolve",
    description:
      "Prepare for deployment and identify opportunities for future improvements.",
  },
];

const faqs = [
  {
    question: "What is custom software development?",
    answer:
      "Custom software development involves designing and building applications around specific business processes, users and operational requirements instead of relying entirely on off-the-shelf software.",
  },
  {
    question:
      "Does OPV AI Realty Tech provide software development services in Hyderabad?",
    answer:
      "OPV AI Realty Tech is based in Hyderabad and delivers custom software engineering, enterprise applications, startup MVP builds, API integrations, backend engineering, legacy modernization, QA testing, and ongoing maintenance.",
  },
  {
    question:
      "What types of business applications can you develop?",
    answer:
      "Projects may include enterprise management platforms, partner systems, operational engines, workflow applications, and industry-specific core software.",
  },
  {
    question:
      "Can you integrate custom software with web, mobile, and cloud platforms?",
    answer:
      "Yes. Our Software & Product Engineering team partners closely with our Web & Mobile Development and SaaS, Cloud & DevOps teams when your product needs consumer apps or multi-tenant cloud hosting.",
  },
  {
    question: "Can custom software integrate with existing systems?",
    answer:
      "Many applications can integrate with existing CRM, ERP, payment, communication and third-party services through suitable APIs or other supported integration methods.",
  },
  {
    question:
      "What is the difference between custom software and SaaS?",
    answer:
      "Custom software is developed around particular requirements. SaaS describes a software delivery model in which applications are generally accessed online, often through subscriptions. A custom-built application can also be offered as SaaS.",
  },
  {
    question:
      "How long does custom software development take?",
    answer:
      "Timelines depend on project scope, feature complexity, integrations, design, testing and deployment requirements. A discovery and planning phase helps establish a realistic schedule.",
  },
  {
    question:
      "How much does custom software development cost in Hyderabad?",
    answer:
      "Costs vary according to application features, user roles, platforms, integrations, architecture, security requirements and ongoing maintenance. A requirements assessment is needed for an accurate proposal.",
  },
];

const relatedSolutions = [
  {
    title: "AI & Intelligent Automation",
    href: "/solutions/ai-intelligent-automation",
  },
  {
    title: "CRM, ERP & Business Systems",
    href: "/solutions/crm-erp-business-systems",
  },
  {
    title: "SaaS, Cloud & DevOps",
    href: "/solutions/saas-cloud-devops",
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
      name: "Software & Product Engineering Services",
      serviceType:
        "Custom Software Development and Digital Product Engineering",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "State", name: "Telangana" },
        { "@type": "Country", name: "India" },
        buildFaqSchema(faqs),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software Engineering Services",
        itemListElement: services.map((service) => ({
          "@type": "OfferCatalog",
          name: service.title,
          description: service.description,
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
          name: "Software & Product Engineering",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

export default function SoftwareEngineeringPage() {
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
                Software & Product Engineering
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <Code2 className="h-4 w-4" />
                Service 02 · Software &amp; Product Engineering
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                Software &amp; Product Engineering
                <span className="mt-3 block text-[#075B3B]">
                  From Business Ideas to Powerful Digital Products.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#526577] sm:text-lg">
                Design and engineer reliable, scalable and customized software
                solutions aligned with business objectives, industry
                requirements and long-term growth.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                From custom enterprise applications and startup MVPs to API
                integrations, legacy modernization, QA testing, and continuous
                support, OPV AI Realty Tech delivers dependable software built
                to scale.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss Your Software Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <Link
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  Explore Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="mt-5 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 text-[#075B3B]" />
                Hyderabad, Telangana · Serving businesses across India
              </p>
            </div>

            {/* SOFTWARE ARCHITECTURE VISUAL */}
            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    OPV Software Engineering
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold">
                    Digital Product Architecture
                  </h2>
                </div>
                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <Layers3 className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {[
                  {
                    icon: Layers3,
                    title: "Architecture & APIs",
                    description:
                      "Clean interfaces, third-party integrations and modular API services",
                  },
                  {
                    icon: Code2,
                    title: "Application Engineering",
                    description:
                      "Business logic, workflows and application services",
                  },
                  {
                    icon: Database,
                    title: "Data & Integrations",
                    description:
                      "Databases, APIs and connected business systems",
                  },
                ].map((layer, index) => {
                  const Icon = layer.icon;

                  return (
                    <div key={layer.title}>
                      <div className="flex items-start gap-4 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5">
                        <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-extrabold">
                            {layer.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-[#526577]">
                            {layer.description}
                          </p>
                        </div>
                      </div>
                      {index < 2 && (
                        <div className="mx-auto h-5 w-px bg-[#C6A052]" />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0F6F1] p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#075B3B]" />
                <p className="text-sm font-medium">
                  Architecture shaped around project requirements
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Technology Built Around Your Business
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Software That Solves Real Business Challenges
            </h2>
            <p className="mt-4 leading-8 text-[#526577]">
              Every business has its own processes,
              customers and objectives. Custom
              software provides flexibility to create
              digital tools around those requirements.
              We focus on understanding the problem,
              defining the product and choosing an
              appropriate development approach.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-24 border-y border-[#E5E9E3] bg-[#F8F6F0] py-8"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Key Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Software &amp; Product Engineering Capabilities
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Design and engineer reliable, scalable and customized software
              solutions aligned with business objectives, industry requirements
              and long-term growth.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-extrabold tracking-wider text-[#C6A052]">
                      {service.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-[#526577]">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCT TYPES */}
      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Digital Products
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              What Can We Build for Your Business?
            </h2>
            <p className="mt-4 leading-8 text-[#526577]">
              Whether you are starting with a new
              idea or improving an existing process,
              we can help define a suitable digital
              product scope and technical approach.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-bold text-[#075B3B] hover:underline"
            >
              Share Your Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {productTypes.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4"
              >
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#075B3B]" />
                <span className="text-sm font-medium leading-7 text-[#526577]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Engineering Principles
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Beyond Writing Code
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Effective software development
              considers the people, processes
              and business objectives behind
              every product.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                  Principle {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-xl font-extrabold">
                  {benefit.title}
                </h3>
                <p className="mt-4 leading-8 text-[#526577]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Our Development Process
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              From Concept to Digital Product
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              A structured approach keeps
              development aligned with your
              requirements and project objectives.
            </p>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
              >
                <span className="text-3xl font-black text-[#C6A052]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-extrabold">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#526577]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SolutionProofSection
        eyebrow="Engineering Scope Clarity"
        heading="Enterprise Software, MVPs & API Engineering vs. Websites"
        subheading="Choosing the right engineering track—separating backend-heavy business software and API modernization from marketing websites and UI builds."
        cards={[
          {
            number: "01",
            badge: "Enterprise Software",
            title: "Bespoke Internal & Operational Systems",
            description:
              "Multi-role applications for complex approvals, billing engines, domain workflows, and auditability.",
            points: [
              "Complex domain data models & state machines",
              "Role-based permissions & compliance logs",
              "Long-term maintainability & test suites",
            ],
          },
          {
            number: "02",
            badge: "Startup MVPs",
            title: "Product Validation & v1 Architecture",
            description:
              "Lean, production-capable v1 builds engineered so early traction never forces a full rewrite.",
            points: [
              "Scoped core workflows shipped in milestones",
              "Clean API contracts ready for mobile & SaaS growth",
              "Analytics & feedback loops built in",
            ],
          },
          {
            number: "03",
            badge: "API & Modernization",
            title: "Legacy Refactoring & System Bridges",
            description:
              "Connect aging ERPs, databases, and third-party services through reliable REST/webhook layers.",
            points: [
              "Incremental strangler-pattern migrations",
              "Automated QA regression & contract testing",
              "For marketing sites & mobile UI, see Web & Mobile Development",
            ],
          },
        ]}
      />

      {/* FAQs */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Software Development FAQs
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Common questions about custom
              software, applications, integrations
              and digital product development.
            </p>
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

      {/* RELATED SOLUTIONS */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Explore Related Technology Solutions
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Connect software engineering with
            AI automation, business systems
            and cloud technology.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedSolutions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-5 transition hover:border-[#075B3B]/30"
              >
                <span className="text-sm font-bold">
                  {item.title}
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#075B3B]" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#075B3B] py-8 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Rocket className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Have an Idea for Your Next Software Product?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Tell us what you want to build.
            Explore your requirements,
            technical possibilities and
            a practical development approach.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Discuss Your Software Project
              <ArrowRight className="h-4 w-4" />
            </Link>
            <CalendlyButton
              label="Book 30-Min Call"
              variant="dark-surface"
            />
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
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
        </div>
      </section>
    </main>
  );
}
