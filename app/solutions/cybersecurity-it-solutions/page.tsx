import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import { buildFaqSchema } from "@/lib/schema";
import SolutionProofSection from "@/app/components/solutions/SolutionProofSection";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  FileSearch,
  Fingerprint,
  Headset,
  LockKeyhole,
  MapPin,
  Network,
  Phone,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

// ==========================================
// SEO CONFIGURATION
// ==========================================

const SITE_URL = SITE_CONFIG.url;

const PAGE_PATH =
  "/solutions/cybersecurity-it-solutions";

const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const PAGE_TITLE =
  "Cybersecurity & IT Infrastructure Services in Hyderabad | OPV AI Realty Tech";

const PAGE_DESCRIPTION =
  "Protect business applications, information and digital infrastructure — application & API security, cloud security, network security, vulnerability assessments, IAM, data privacy, database security, backup & disaster recovery, security monitoring, and IT support.";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  keywords: [
    "Cybersecurity & IT Infrastructure",
    "Cybersecurity company in Hyderabad",
    "Cybersecurity services Hyderabad",
    "IT infrastructure solutions Hyderabad",
    "Application and API security",
    "Cloud security services Hyderabad",
    "Network and infrastructure security",
    "Vulnerability assessments",
    "Identity and access management",
    "Data privacy and protection",
    "Database security services",
    "Backup and disaster recovery",
    "Security monitoring",
    "IT consulting and managed support",
    "Cybersecurity consulting India",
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
    title: "Application & API Security",
    description:
      "Protect web, mobile, and enterprise applications alongside internal and external interfaces through secure engineering, authentication controls, and input validation.",
  },
  {
    number: "02",
    icon: Cloud,
    title: "Cloud Security",
    description:
      "Harden cloud configurations, storage access policies, workload permissions, and environment isolation for cloud-hosted applications and infrastructure.",
  },
  {
    number: "03",
    icon: Network,
    title: "Network & Infrastructure Security",
    description:
      "Strengthen network segmentation, server hardening, perimeter controls, and digital infrastructure resilience across business environments.",
  },
  {
    number: "04",
    icon: FileSearch,
    title: "Vulnerability Assessments",
    description:
      "Conduct structured vulnerability assessments, configuration reviews, and security posture audits to surface potential weaknesses early.",
  },
  {
    number: "05",
    icon: Fingerprint,
    title: "Identity & Access Management",
    description:
      "Implement role-based access control, least-privilege permissions, authentication policies, and centralized identity governance across systems.",
  },
  {
    number: "06",
    icon: LockKeyhole,
    title: "Data Privacy & Protection",
    description:
      "Establish structured data privacy controls, encrypted storage and transmission practices, and safeguard standards for sensitive organizational information.",
  },
  {
    number: "07",
    icon: Database,
    title: "Database Security",
    description:
      "Protect core operational databases through strict access governance, privilege separation, activity auditing, and secure storage safeguards.",
  },
  {
    number: "08",
    icon: RefreshCw,
    title: "Backup & Disaster Recovery",
    description:
      "Design resilient backup procedures, recovery playbooks, and business continuity plans so critical systems recover reliably after disruptions.",
  },
  {
    number: "09",
    icon: Activity,
    title: "Security Monitoring",
    description:
      "Maintain ongoing visibility into system health, anomalous access patterns, and configuration changes through structured monitoring and alerting.",
  },
  {
    number: "10",
    icon: Headset,
    title: "IT Consulting & Managed Support",
    description:
      "Provide dependable IT advisory, infrastructure planning, security roadmap execution, and proactive ongoing infrastructure support.",
  },
];

// ==========================================
// SECURITY FOCUS AREAS
// ==========================================

const securityAreas = [
  {
    icon: LockKeyhole,
    title: "Protect Applications",
    description:
      "Consider secure development practices, authentication, authorization, input validation and the handling of sensitive application data.",
  },
  {
    icon: Server,
    title: "Secure Infrastructure",
    description:
      "Review infrastructure configurations, server environments, network exposure and system access arrangements.",
  },
  {
    icon: UserCheck,
    title: "Manage User Access",
    description:
      "Organize user identities, role-based permissions and authentication requirements across business systems.",
  },
  {
    icon: Database,
    title: "Safeguard Business Data",
    description:
      "Assess data access, storage, backup arrangements and information handling requirements.",
  },
];

// ==========================================
// CAPABILITIES
// ==========================================

const capabilities = [
  "Application and API security",
  "Cloud environment security",
  "Network & infrastructure hardening",
  "Structured vulnerability assessments",
  "Identity & access management (IAM)",
  "Data privacy & protection controls",
  "Database access & integrity protection",
  "Backup & disaster recovery readiness",
  "Continuous security monitoring",
  "IT consulting & advisory planning",
  "Managed infrastructure support",
  "Security-focused engineering reviews",
];

// ==========================================
// BUSINESS BENEFITS
// ==========================================

const benefits = [
  {
    title: "Improved Security Awareness",
    description:
      "Understand potential weaknesses and security considerations across applications and business technology environments.",
  },
  {
    title: "More Controlled Access",
    description:
      "Plan user permissions and authentication arrangements according to business roles and system requirements.",
  },
  {
    title: "Better Technology Risk Visibility",
    description:
      "Identify areas requiring attention and organize security improvement priorities.",
  },
  {
    title: "Improved Operational Preparedness",
    description:
      "Consider backup strategies, recovery requirements and continuity planning for important business systems.",
  },
];

// ==========================================
// SECURITY PROCESS
// ==========================================

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your applications, infrastructure, business data and technology environment.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Review relevant configurations, access arrangements and potential technology risk areas.",
  },
  {
    number: "03",
    title: "Recommend",
    description:
      "Identify improvement opportunities and define a practical action plan based on priorities.",
  },
  {
    number: "04",
    title: "Implement",
    description:
      "Plan and carry out agreed security and IT improvements within the defined project scope.",
  },
  {
    number: "05",
    title: "Review",
    description:
      "Evaluate the implemented improvements and identify additional requirements as systems evolve.",
  },
];

// ==========================================
// FAQ CONTENT
// ==========================================

const faqs = [
  {
    question: "What are cybersecurity services?",
    answer:
      "Cybersecurity services help organizations assess and improve the security of applications, infrastructure, networks, cloud environments, user access and business information.",
  },
  {
    question:
      "Does OPV AI Realty Tech provide cybersecurity services in Hyderabad?",
    answer:
      "OPV AI Realty Tech is based in Hyderabad and offers cybersecurity and IT solutions covering application security considerations, cloud configuration reviews, access management planning and technology security assessments.",
  },
  {
    question:
      "What is an application security assessment?",
    answer:
      "An application security assessment examines relevant security controls, configurations and implementation practices to identify potential weaknesses. The exact scope and testing methods depend on the agreed engagement.",
  },
  {
    question: "Why is cloud security important?",
    answer:
      "Cloud security helps organizations manage access, configurations, storage permissions and other risks associated with cloud-hosted applications and infrastructure.",
  },
  {
    question:
      "What is identity and access management?",
    answer:
      "Identity and access management, or IAM, involves controlling how users authenticate and which applications, resources and information they are authorized to access.",
  },
  {
    question:
      "Can cybersecurity services help protect business websites?",
    answer:
      "Security reviews can identify potential website risks and improvement opportunities involving authentication, access controls, configurations and application development practices. No security assessment can guarantee complete protection against cyberattacks.",
  },
  {
    question:
      "What is the difference between backup and disaster recovery?",
    answer:
      "Backup refers to maintaining recoverable copies of data. Disaster recovery covers the broader processes, systems and procedures required to restore business technology after a disruption.",
  },
  {
    question:
      "How do vulnerability assessments and security monitoring work together?",
    answer:
      "Vulnerability assessments evaluate applications, interfaces, and infrastructure configurations at a point in time to uncover weaknesses, while security monitoring tracks ongoing operational activity and configuration changes so teams can respond promptly.",
  },
  {
    question:
      "What does IT consulting and managed support include?",
    answer:
      "IT consulting and managed support help organizations plan reliable infrastructure, maintain day-to-day system stability, coordinate security updates, and align IT operations with business growth.",
  },
  {
    question:
      "How much do cybersecurity and IT infrastructure services cost in Hyderabad?",
    answer:
      "Pricing depends on the number and complexity of applications, infrastructure scope, assessment requirements, implementation work and ongoing support needs. A defined project scope is required for an accurate estimate.",
  },
];

// ==========================================
// RELATED SOLUTIONS
// ==========================================

const relatedSolutions = [
  {
    title: "SaaS, Cloud & DevOps",
    href: "/solutions/saas-cloud-devops",
  },
  {
    title: "Software & Product Engineering",
    href: "/solutions/software-engineering",
  },
  {
    title: "CRM, ERP & Business Systems",
    href: "/solutions/crm-erp-business-systems",
  },
];

// ==========================================
// JSON-LD STRUCTURED DATA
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
      name: "Cybersecurity & IT Infrastructure",
      serviceType: "Cybersecurity and IT Infrastructure Services",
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
        name: "Cybersecurity and IT Infrastructure Services",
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
          name: "Cybersecurity & IT Infrastructure",
          item: PAGE_URL,
        },
      ],
    },
  ],
};

// ==========================================
// PAGE COMPONENT
// ==========================================

export default function CybersecurityITSolutionsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">
      <JsonLd data={structuredData} />

      {/* ====================================
          HERO SECTION
      ==================================== */}

      <section className="relative border-b border-[#E5E9E3] bg-[#F8F6F0]">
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
                Cybersecurity &amp; IT Infrastructure
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                <ShieldCheck className="h-4 w-4" />
                Service 07 · Cybersecurity &amp; IT Infrastructure
              </div>

              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-[54px]">
                Cybersecurity &amp; IT Infrastructure
                <span className="mt-3 block text-[#075B3B]">
                  Secure Technology. Stronger Business.
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-base leading-8 text-[#526577] sm:text-lg">
                Protect business applications, information and digital
                infrastructure through security-focused engineering and
                dependable IT solutions.
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                From application, API, cloud, and database security to
                vulnerability assessments, identity management, data privacy,
                disaster recovery, monitoring, and managed IT support, OPV AI
                Realty Tech helps build resilient digital environments.
              </p>

              <div className="mt-4 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Discuss Your Security Requirements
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

            {/* HERO SECURITY PANEL */}

            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-5 shadow-[0_20px_60px_rgba(38,60,80,0.07)]">
              <div className="flex items-center justify-between border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    OPV Security & IT
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold">
                    Digital Security Framework
                  </h2>
                </div>

                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-[#075B3B]/15 bg-[#F0F6F1] text-[#075B3B]">
                  <Shield className="h-12 w-12" strokeWidth={1.5} />
                </div>

                <h3 className="mt-5 text-xl font-extrabold">
                  Security by Design
                </h3>

                <p className="mt-2 text-sm leading-7 text-[#526577]">
                  Security considerations across the technology lifecycle
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                {[
                  {
                    icon: LockKeyhole,
                    title: "Access Control",
                    description: "Identity and permissions",
                  },
                  {
                    icon: Cloud,
                    title: "Cloud Security",
                    description: "Infrastructure configurations",
                  },
                  {
                    icon: Database,
                    title: "Data Protection",
                    description: "Data handling and recovery",
                  },
                  {
                    icon: FileSearch,
                    title: "Security Reviews",
                    description: "Assessment and improvement",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                    >
                      <Icon className="h-6 w-6 text-[#075B3B]" />

                      <h3 className="mt-4 text-sm font-bold">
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
                  Security planning aligned with business requirements
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================
          INTRODUCTION
      ==================================== */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Responsible Business Technology
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Build a More Secure Foundation for Digital Operations
            </h2>

            <p className="mt-4 text-base leading-8 text-[#526577]">
              Websites, applications, cloud environments
              and enterprise systems introduce different
              security considerations. Organizations need
              visibility into how their systems are configured,
              who can access them and how important information
              is handled.
            </p>

            <p className="mt-4 text-base leading-8 text-[#526577]">
              A structured approach to cybersecurity helps
              businesses identify potential risks, review
              existing safeguards and prioritize improvements
              across their technology environment.
            </p>
          </div>
        </div>
      </section>

      {/* ====================================
          SERVICES
      ==================================== */}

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
              Cybersecurity &amp; IT Infrastructure Capabilities
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Protect business applications, information and digital
              infrastructure through security-focused engineering and
              dependable IT solutions.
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

      {/* ====================================
          SECURITY AREAS
      ==================================== */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Security Focus Areas
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Security Across Your Technology Environment
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Effective security planning considers
              applications, infrastructure, users
              and business information together.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {securityAreas.map((area) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold">
                    {area.title}
                  </h3>

                  <p className="mt-4 leading-8 text-[#526577]">
                    {area.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================
          CAPABILITIES
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:px-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Practical Security Planning
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Cybersecurity & IT Capabilities
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Every technology environment has different
              security requirements. Our approach focuses
              on understanding relevant risks, reviewing
              existing controls and identifying improvements
              appropriate to the project scope.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 font-bold text-[#075B3B] hover:underline"
            >
              Discuss Your Security Requirements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-[#E5E9E3] bg-white p-4"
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

      {/* ====================================
          BUSINESS BENEFITS
      ==================================== */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Business Value
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Why Cybersecurity Matters for Business
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A considered cybersecurity approach
              can help organizations understand
              technology risks and prioritize
              practical improvements.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {benefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                  Benefit {String(index + 1).padStart(2, "0")}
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

      {/* ====================================
          DEVELOPMENT & SECURITY PROCESS
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-5 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Our Approach
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Our Cybersecurity Assessment & Improvement Process
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              A structured process helps align
              security improvements with your
              technology environment and
              business priorities.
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

      {/* ====================================
          SECURITY PLANNING SECTION
      ==================================== */}

      <section className="py-8">
        <div className="mx-auto grid max-w-7xl items-center gap-5 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Security-Aware Development
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Security Considerations from Planning to Deployment
            </h2>

            <p className="mt-4 leading-8 text-[#526577]">
              Security is an important consideration
              when developing websites, applications,
              cloud platforms and business systems.
            </p>

            <p className="mt-4 leading-8 text-[#526577]">
              Authentication, permissions, secure
              configurations, data handling and
              recovery requirements should be
              considered as part of technology
              planning and implementation.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                icon: ShieldCheck,
                title: "Security Planning",
              },
              {
                icon: LockKeyhole,
                title: "Access Management",
              },
              {
                icon: Database,
                title: "Data Handling",
              },
              {
                icon: RefreshCw,
                title: "Recovery Planning",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 sm:p-5"
                >
                  <Icon className="h-5 w-5 text-[#075B3B]" />

                  <h3 className="mt-4 font-bold">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SolutionProofSection
        eyebrow="Engineering Scope & Methodology"
        heading="Supported Security Practices & Engagement Boundaries"
        subheading="We distinguish clearly between the engineering controls we implement in software delivery and formal third-party statutory audits."
        cards={[
          {
            number: "01",
            badge: "Supported Controls",
            title: "Application, API & Auth Hardening",
            description:
              "Defensive engineering controls embedded directly into web, mobile, SaaS, and backend API builds.",
            points: [
              "OWASP-aligned input validation & XSS/CSRF protection",
              "Role-Based Access Control (RBAC) & least-privilege IAM",
              "Signed webhooks, rate limiting & encrypted secrets",
            ],
          },
          {
            number: "02",
            badge: "Methodology",
            title: "Cloud Posture, CI/CD & Backup Readiness",
            description:
              "Practical infrastructure hygiene to reduce misconfigurations and speed up incident recovery.",
            points: [
              "Dependency & configuration review in CI/CD pipelines",
              "Automated encrypted database backup & restore drills",
              "Environment separation (dev, staging, production)",
            ],
          },
          {
            number: "03",
            badge: "Scope Clarity",
            title: "Verified Qualifications & Audit Boundaries",
            description:
              "Transparent boundaries around internal security engineering versus external accredited certifications.",
            points: [
              "Supports remediation ahead of SOC 2 / ISO readiness",
              "Coordinates cleanly with independent CERT-In / VAPT auditors",
              "No fabricated compliance badges or unverified claims",
            ],
          },
        ]}
      />

      {/* ====================================
          FAQ SECTION
      ==================================== */}

      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-5 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Frequently Asked Questions
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Cybersecurity &amp; IT Infrastructure FAQs
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Common questions about application and API security, cloud and
              network protection, IAM, database safeguards, disaster recovery,
              and managed IT support.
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

      {/* ====================================
          RELATED SOLUTIONS
      ==================================== */}

      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <h2 className="text-2xl font-extrabold">
            Explore Related Technology Solutions
          </h2>

          <p className="mt-4 max-w-3xl leading-8 text-[#526577]">
            Explore how cybersecurity and IT infrastructure connect with
            cloud platforms, software engineering, and enterprise business
            systems.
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

      {/* ====================================
          FINAL CTA
      ==================================== */}

      <section className="bg-[#075B3B] py-8 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <Rocket className="h-5 w-5 text-[#E9CF91]" />
          </div>

          <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
            Ready to Strengthen Your Business Technology?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-white/80">
            Tell us about your applications,
            infrastructure or IT security
            requirements. Explore a practical
            approach aligned with your business.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
            >
              Discuss Your Requirements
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
