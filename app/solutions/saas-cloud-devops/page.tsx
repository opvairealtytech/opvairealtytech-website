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
  CheckCircle2,
  ChevronRight,
  Cloud,
  CloudCog,
  Code2,
  Database,
  Gauge,
  GitBranch,
  LockKeyhole,
  MapPin,
  Network,
  Phone,
  Rocket,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const SITE_URL = SITE_CONFIG.url;
const PAGE_PATH = "/solutions/saas-cloud-devops";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "SaaS, Cloud & DevOps Services in Hyderabad | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "Develop scalable cloud-native applications and subscription-based software platforms — SaaS platform development, multi-tenant architecture, cloud migration, serverless, DevOps, CI/CD, containers, and cloud cost optimization.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "SaaS development company in Hyderabad",
    "SaaS application development Hyderabad",
    "Custom SaaS development services",
    "Cloud computing services Hyderabad",
    "Cloud infrastructure solutions",
    "Cloud architecture consulting",
    "DevOps services Hyderabad",
    "DevOps consulting India",
    "CI/CD pipeline development",
    "Cloud migration services Hyderabad",
    "Cloud infrastructure automation",
    "SaaS platform development",
    "Multi tenant SaaS development",
    "Cloud application development",
    "Cloud deployment services",
    "Infrastructure automation",
    "Application hosting solutions",
    "Cloud modernization services",
    "Scalable software architecture",
    "OPV AI Realty Tech",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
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

// ==========================================
// SERVICES
// ==========================================

const services = [
  {
    number: "01",
    icon: Code2,
    title: "SaaS Platform Development",
    description:
      "Design and engineer subscription-based software platforms built around user onboarding, billing workflows, role permissions, and reliable cloud delivery.",
  },
  {
    number: "02",
    icon: LockKeyhole,
    title: "Multi-Tenant SaaS Architecture",
    description:
      "Architect clean tenant isolation, organization-level controls, data boundaries, and configurable settings to serve multiple clients from a unified codebase.",
  },
  {
    number: "03",
    icon: Cloud,
    title: "Cloud-Native Application Development",
    description:
      "Develop resilient applications built specifically for modern cloud environments with modular services, fault tolerance, and elastic capacity.",
  },
  {
    number: "04",
    icon: Server,
    title: "Cloud Architecture & Consulting",
    description:
      "Plan dependable compute, storage, networking, availability zones, and governance structures matched to organizational growth targets.",
  },
  {
    number: "05",
    icon: CloudCog,
    title: "Cloud Migration Services",
    description:
      "Assess existing workloads and execute structured cloud migrations that modernize infrastructure while safeguarding operational continuity.",
  },
  {
    number: "06",
    icon: Workflow,
    title: "Serverless Architecture",
    description:
      "Implement event-driven serverless workflows and managed compute functions that automatically scale on demand without idle server overhead.",
  },
  {
    number: "07",
    icon: GitBranch,
    title: "DevOps Engineering",
    description:
      "Unify development and operations through automated environment provisioning, repeatable configurations, and proactive observability.",
  },
  {
    number: "08",
    icon: Rocket,
    title: "CI/CD Automation",
    description:
      "Establish automated build, testing, and deployment pipelines enabling faster, reliable, and low-risk software releases.",
  },
  {
    number: "09",
    icon: Network,
    title: "Containerization & Orchestration",
    description:
      "Package services cleanly for portable execution and coordinated multi-service scaling across staging and production clusters.",
  },
  {
    number: "10",
    icon: Gauge,
    title: "Cloud Performance & Cost Optimization",
    description:
      "Monitor utilization, tune throughput and latency, right-size workloads, and reduce wasted infrastructure spend as demand scales.",
  },
];

// ==========================================
// CLOUD CAPABILITIES
// ==========================================

const cloudCapabilities = [
  "Cloud infrastructure planning",
  "Application hosting environments",
  "Cloud storage and database planning",
  "SaaS architecture and development",
  "Development and deployment pipelines",
  "Containerization and orchestration planning",
  "Infrastructure monitoring approaches",
  "Backup and recovery planning",
];

// ==========================================
// BUSINESS BENEFITS
// ==========================================

const benefits = [
  {
    icon: Gauge,
    title: "Scalability",
    description:
      "Plan infrastructure and application architecture around changing workloads, user requirements and future business growth.",
  },
  {
    icon: Workflow,
    title: "Consistent Software Delivery",
    description:
      "Structure development, testing and deployment workflows to support repeatable releases and coordinated engineering activities.",
  },
  {
    icon: ShieldCheck,
    title: "Security Considerations",
    description:
      "Include access controls, infrastructure security and operational safeguards in application and cloud environment planning.",
  },
  {
    icon: LockKeyhole,
    title: "Operational Reliability",
    description:
      "Consider monitoring, backup arrangements, recovery requirements and infrastructure maintenance as part of technology architecture.",
  },
];

// ==========================================
// IMPLEMENTATION PROCESS
// ==========================================

const process = [
  {
    number: "01",
    title: "Assess",
    description:
      "Understand your applications, infrastructure, workloads and business requirements.",
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Define the cloud architecture, deployment model and technical approach.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Configure agreed environments, applications and automation workflows.",
  },
  {
    number: "04",
    title: "Deploy",
    description:
      "Prepare and deploy the solution using the agreed release process.",
  },
  {
    number: "05",
    title: "Monitor & Improve",
    description:
      "Review the operational setup and identify opportunities for optimization.",
  },
];

// ==========================================
// FAQ CONTENT
// ==========================================

const faqs = [
  {
    question: "What is SaaS development?",
    answer:
      "SaaS development involves creating software applications that users access over the internet, commonly through subscription or account-based access models. SaaS products may include CRM systems, ERP platforms, business applications and industry-specific software.",
  },
  {
    question:
      "Does OPV AI Realty Tech provide SaaS development services in Hyderabad?",
    answer:
      "OPV AI Realty Tech is based in Hyderabad and offers SaaS, cloud and DevOps solutions covering software product development, cloud architecture, infrastructure planning and deployment workflows.",
  },
  {
    question: "What are cloud computing services?",
    answer:
      "Cloud computing services provide computing resources such as servers, storage, databases, networking and application hosting through cloud infrastructure rather than relying exclusively on local hardware.",
  },
  {
    question: "What is DevOps?",
    answer:
      "DevOps refers to engineering practices that improve collaboration between software development and IT operations, often using automation, continuous integration, deployment workflows and monitoring.",
  },
  {
    question: "What is a CI/CD pipeline?",
    answer:
      "CI/CD stands for continuous integration and continuous delivery or deployment. A CI/CD pipeline automates appropriate build, testing and release activities to support more consistent software delivery.",
  },
  {
    question: "Can existing business applications be migrated to the cloud?",
    answer:
      "Many applications can be migrated or modernized for cloud environments. Feasibility depends on application architecture, dependencies, security requirements, data storage and infrastructure compatibility.",
  },
  {
    question: "What is multi-tenant SaaS architecture?",
    answer:
      "Multi-tenant SaaS architecture allows multiple customer organizations to use a shared application infrastructure while maintaining appropriate separation of customer data and access permissions.",
  },
  {
    question:
      "How much does SaaS development or cloud infrastructure cost in Hyderabad?",
    answer:
      "Costs depend on application complexity, user requirements, cloud resources, integrations, security needs, deployment architecture and maintenance. A project assessment is needed for an accurate estimate.",
  },
];

// ==========================================
// RELATED SOLUTIONS
// ==========================================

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
    title: "Cybersecurity & IT Infrastructure",
    href: "/solutions/cybersecurity-it-solutions",
  },
];

// ==========================================
// STRUCTURED DATA
// ==========================================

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
      breadcrumb: {
        "@id": `${PAGE_URL}#breadcrumb`,
      },
      about: {
        "@id": `${PAGE_URL}#service`,
      },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "SaaS, Cloud & DevOps Solutions",
      serviceType:
        "SaaS Development, Cloud Infrastructure and DevOps Services",
      description: PAGE_DESCRIPTION,
      url: PAGE_URL,
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Hyderabad",
        },
        {
          "@type": "State",
          name: "Telangana",
        },
        {
          "@type": "Country",
          name: "India",
        },
        buildFaqSchema(faqs),
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SaaS, Cloud and DevOps Services",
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
          name: "SaaS, Cloud & DevOps",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function SaaSCloudDevOpsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">
      <JsonLd data={structuredData} />

      {/* HERO SECTION */}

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
                SaaS, Cloud & DevOps
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <Cloud className="h-4 w-4" />
                Service 03 · SaaS, Cloud &amp; DevOps
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                SaaS, Cloud &amp; DevOps
                <span className="mt-3 block text-[#075B3B]">
                  Build for Today. Scale for Tomorrow.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#526577] sm:text-lg">
                Develop scalable cloud-native applications and subscription-based
                software platforms with reliable infrastructure and efficient
                deployment systems.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                From multi-tenant SaaS platforms and serverless architectures to
                cloud migration, CI/CD automation, container orchestration, and
                cost optimization, OPV AI Realty Tech builds dependable cloud
                foundations aligned with business growth.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss Your Cloud Project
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

            {/* CLOUD ARCHITECTURE VISUAL */}

            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    OPV Cloud Technology
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold">
                    Connected Cloud Architecture
                  </h2>
                </div>

                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <Cloud className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                {[
                  {
                    icon: CloudCog,
                    title: "Cloud Infrastructure",
                    description:
                      "Environments for business applications",
                  },
                  {
                    icon: Code2,
                    title: "SaaS Platforms",
                    description:
                      "Connected digital products and services",
                  },
                  {
                    icon: GitBranch,
                    title: "DevOps Workflows",
                    description:
                      "Structured build and release processes",
                  },
                  {
                    icon: Database,
                    title: "Data Services",
                    description:
                      "Data storage and application connectivity",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                    >
                      <Icon className="h-5 w-5 text-[#075B3B]" />

                      <h3 className="mt-4 text-sm font-extrabold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-[#526577]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0F6F1] p-5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#075B3B]" />

                <p className="text-sm font-medium">
                  Infrastructure planned around business requirements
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
              A Foundation for Digital Growth
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Technology Infrastructure That Grows with Your Business
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Digital products need more than
              application code. They also require
              suitable infrastructure, deployment
              processes and operational planning.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              Cloud and DevOps approaches can help
              organizations manage application
              environments, coordinate software
              releases and plan for changing
              technical requirements.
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
              SaaS, Cloud &amp; DevOps Capabilities
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Develop scalable cloud-native applications and subscription-based
              software platforms with reliable infrastructure and efficient
              deployment systems.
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

      {/* CLOUD CAPABILITIES */}

      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Technology Capabilities
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Cloud & Infrastructure Building Blocks
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              The right cloud environment depends
              on your application architecture,
              workloads, security requirements
              and operating model.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              We help assess technical requirements
              and define suitable infrastructure
              and deployment approaches.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-bold text-[#075B3B] hover:underline"
            >
              Discuss Your Infrastructure Needs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {cloudCapabilities.map((item) => (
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

      {/* SAAS ARCHITECTURE */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              SaaS Product Engineering
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              SaaS Architecture Designed Around Your Product
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Successful SaaS products require
              thoughtful planning across application
              architecture, user access, data
              management and deployment.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Code2,
                title: "Product Architecture",
                description:
                  "Application structure, modules and product requirements.",
              },
              {
                icon: LockKeyhole,
                title: "User & Tenant Access",
                description:
                  "Authentication, permissions and tenant separation.",
              },
              {
                icon: Database,
                title: "Data Architecture",
                description:
                  "Database planning, storage and application connectivity.",
              },
              {
                icon: Cloud,
                title: "Cloud Deployment",
                description:
                  "Hosting environments, deployment and operational planning.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BUSINESS BENEFITS */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Business Value
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Build a Stronger Digital Foundation
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Thoughtful infrastructure and delivery
              practices can support application
              management and ongoing development.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 leading-8 text-[#526577]">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* IMPLEMENTATION PROCESS */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our SaaS, Cloud & DevOps Implementation Process
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A structured process helps align
              cloud architecture and deployment
              workflows with your application
              requirements and business goals.
            </p>
          </div>

          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {process.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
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
        eyebrow="Architecture & Stack Blueprint"
        heading="Multi-Tenant SaaS & Cloud DevOps Architecture"
        subheading="Engineering blueprints designed for clean tenant isolation, reliable background processing, and predictable cloud releases."
        cards={[
          {
            number: "01",
            badge: "Multi-Tenancy",
            title: "Tenant Isolation, Auth & RBAC Layer",
            description:
              "Enforce strict organization boundaries across API middleware, database queries, and object storage.",
            points: [
              "Organization-scoped tokens & fine-grained RBAC",
              "Row-level or schema-level tenant isolation",
              "Self-serve workspace onboarding & audit logs",
            ],
          },
          {
            number: "02",
            badge: "Async & APIs",
            title: "API Gateway, Webhooks & Worker Queues",
            description:
              "Decouple user-facing requests from heavy exports, billing syncs, and omnichannel messaging.",
            points: [
              "Rate-limited REST/GraphQL endpoints",
              "Idempotent background job queues with retries",
              "Structured observability & error alerting",
            ],
          },
          {
            number: "03",
            badge: "Cloud & CI/CD",
            title: "Automated Pipelines & Supported Stacks",
            description:
              "Zero-downtime deployments across modern cloud providers with reproducible infrastructure.",
            points: [
              "Next.js / React, Node.js, Python & PostgreSQL stacks",
              "Docker containers, AWS / GCP / Azure / Vercel hosting",
              "Automated lint, typecheck, build & migration gates",
            ],
          },
        ]}
      />

      {/* FAQ */}

      <section className="py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              SaaS Development, Cloud & DevOps FAQs
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Answers to common questions about
              SaaS applications, cloud architecture,
              infrastructure and deployment.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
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

      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Explore Related Technology Solutions
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Explore how SaaS and cloud technologies
            connect with AI development, enterprise
            systems and cybersecurity.
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {relatedSolutions.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between gap-4 rounded-xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30"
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
            Ready to Build Your Next Cloud-Powered Product?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Tell us about your SaaS product,
            cloud infrastructure or DevOps
            requirements. Explore a practical
            technology approach aligned with
            your business.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Discuss Your Cloud Project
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
