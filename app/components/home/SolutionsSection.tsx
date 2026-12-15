import Link from "next/link";
import CalendlyButton from "../contact/CalendlyButton";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Cloud,
  Database,
  BriefcaseBusiness,
  ShieldCheck,
  TrendingUp,
  Smartphone,
  Sparkles,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

const divisions = [
  {
    label: "Division I",
    name: "Technology & Intelligence",
    range: "01 – 04, 08 – 10",
  },
  {
    label: "Division II",
    name: "Communication & Connectivity",
    range: "06",
  },
  {
    label: "Division III",
    name: "Branding & Business Growth",
    range: "05 & 07",
  },
];

const solutions = [
  {
    id: "ai",
    number: "01",
    division: "Technology & Intelligence",
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    href: "/solutions/ai-intelligent-automation",
    description:
      "Generative AI, autonomous AI agents, conversational chatbots, voice agents, LLM & RAG knowledge systems, and business workflow automation.",
    services: [
      "Generative & Agentic AI",
      "AI Chatbots & Voice Agents",
      "LLM, RAG & ML Systems",
      "Business Process Automation",
      "Document & Workflow AI",
    ],
  },
  {
    id: "business-systems",
    number: "02",
    division: "Technology & Intelligence",
    icon: BriefcaseBusiness,
    title: "CRM, ERP & Business Systems",
    href: "/solutions/crm-erp-business-systems",
    description:
      "Connected operational systems for custom CRM, ERP, sales pipelines, channel partner portals, HRMS, procurement, and finance management.",
    services: [
      "Custom CRM & ERP Software",
      "Lead & Sales Pipeline Systems",
      "Channel Partner & HRMS",
      "Inventory & Procurement",
      "Operations & Finance Portals",
    ],
  },
  {
    id: "security",
    number: "03",
    division: "Technology & Intelligence",
    icon: ShieldCheck,
    title: "Cybersecurity & IT Infrastructure",
    href: "/solutions/cybersecurity-it-solutions",
    description:
      "Protect digital assets with application, API, cloud, and database security, vulnerability assessments, IAM, disaster recovery, and IT support.",
    services: [
      "Application, API & Cloud Security",
      "Vulnerability Assessments",
      "Identity & Access Management",
      "Database & Backup Recovery",
      "Security Monitoring & IT Support",
    ],
  },
  {
    id: "data",
    number: "04",
    division: "Technology & Intelligence",
    icon: Database,
    title: "Data, Analytics & Business Intelligence",
    href: "/solutions/data-business-intelligence",
    description:
      "Convert operational data into actionable intelligence with data engineering, real-time BI dashboards, forecasting, and AI reporting.",
    services: [
      "Data Engineering & Integration",
      "Real-Time BI Dashboards",
      "Predictive & Sales Analytics",
      "AI-Powered Executive Reporting",
      "Data Governance & Quality",
    ],
  },
  {
    id: "growth",
    number: "05",
    division: "Branding & Business Growth",
    icon: TrendingUp,
    title: "Digital Marketing & Revenue Growth",
    href: "/solutions/digital-growth-marketing",
    description:
      "Accelerate customer acquisition with technical & local SEO, Answer Engine (AEO) and Generative Engine (GEO) optimization, PPC, and Meta ads.",
    services: [
      "SEO, Local SEO, AEO & GEO",
      "Google Ads & PPC Campaigns",
      "Meta & Performance Marketing",
      "B2B & B2C Lead Generation",
      "Funnel & ROI Optimization",
    ],
  },
  {
    id: "opv-connect",
    number: "06",
    division: "Communication & Connectivity",
    icon: MessageCircle,
    title: "OPV Connect",
    href: "/solutions/opv-connect",
    description:
      "AI-powered multi-tenant CPaaS platform enabling businesses to connect, authenticate, and engage customers across WhatsApp, SMS, voice, and email.",
    services: [
      "WhatsApp Business API & Campaigns",
      "Bulk, Transactional & Promo SMS",
      "Smart Mobile & WhatsApp OTP",
      "Voice, IVR & Email Infrastructure",
      "DLT Onboarding & Agency APIs",
    ],
  },
  {
    id: "exclusive-branding",
    number: "07",
    division: "Branding & Business Growth",
    icon: Sparkles,
    title: "Personal & Corporate Brand Strategy",
    href: "/solutions/exclusive-branding",
    description:
      "Distinctive personal, executive, and corporate brand strategy combining positioning, visual identity, thought leadership, PR, media, and reputation intelligence.",
    services: [
      "Executive & Personal Branding",
      "Corporate Brand Identity Systems",
      "Thought Leadership & PR Outreach",
      "Reputation & Review Intelligence",
      "Creative Media & Employer Brand",
    ],
  },
  {
    id: "cloud",
    number: "08",
    division: "Technology & Intelligence",
    icon: Cloud,
    title: "SaaS, Cloud & DevOps",
    href: "/solutions/saas-cloud-devops",
    description:
      "Multi-tenant SaaS platforms, cloud-native applications, serverless architecture, automated CI/CD pipelines, and cloud infrastructure optimization.",
    services: [
      "Multi-Tenant SaaS Platforms",
      "Cloud-Native Architecture",
      "Cloud Migration & Serverless",
      "DevOps & CI/CD Automation",
      "Containers & Cost Optimization",
    ],
  },
  {
    id: "software",
    number: "09",
    division: "Technology & Intelligence",
    icon: Code2,
    title: "Software & Product Engineering",
    href: "/solutions/software-engineering",
    description:
      "Reliable, scalable custom software engineering, enterprise applications, startup MVPs, API development, legacy modernization, and QA.",
    services: [
      "Custom Enterprise Software",
      "Digital Product & MVP Builds",
      "Software Architecture Consulting",
      "API & System Integrations",
      "Legacy Modernization & QA",
    ],
  },
  {
    id: "digital-experience",
    number: "10",
    division: "Technology & Intelligence",
    icon: Smartphone,
    title: "Web & Mobile Development",
    href: "/solutions/web-mobile-experiences",
    description:
      "High-performance corporate websites, e-commerce stores, dynamic web applications, PWAs, Android & iOS apps, and accessible UI/UX design.",
    services: [
      "Corporate & E-Commerce Web",
      "Dynamic Web Apps & PWAs",
      "Android & iOS Mobile Apps",
      "UI/UX Design & Landing Pages",
      "Speed & Accessibility Optimization",
    ],
  },
];

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solutions-heading"
      className="scroll-mt-24 bg-[#F8F6F0] py-16 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* SECTION INTRO */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
            <BrainCircuit className="h-4 w-4 text-[#075B3B]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Our Technology &amp; Business Capabilities
            </span>
          </div>

          <h2
            id="solutions-heading"
            className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
          >
            One Technology Partner.
            <span className="mt-2 block text-[#075B3B]">
              Ten Powerful Capabilities.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#526577] sm:text-base">
            From artificial intelligence and software engineering to intelligent
            communication, digital marketing, and strategic personal and corporate
            branding, OPV AI Realty Tech helps businesses build, automate,
            connect, promote, and grow.
          </p>

          {/* THREE STRATEGIC DIVISIONS */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {divisions.map((division) => (
              <div
                key={division.label}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E9E3] bg-white px-4 py-2 text-xs font-semibold text-[#263C50] shadow-xs"
              >
                <span className="font-extrabold text-[#075B3B]">
                  {division.label}
                </span>
                <span className="text-[#C6A052]">&bull;</span>
                <span>{division.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SOLUTIONS GRID */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {solutions.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                id={item.id}
                className="group flex scroll-mt-28 flex-col rounded-2xl border border-[#E5E9E3] bg-white p-6 shadow-[0_8px_25px_rgba(38,60,80,0.035)] transition-all duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_18px_45px_rgba(38,60,80,0.09)]"
              >
                {/* CARD HEADER */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#075B3B]/[0.07] text-[#075B3B] transition duration-300 group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-sm font-extrabold tracking-wider text-[#C6A052]">
                    {item.number}
                  </span>
                </div>

                {/* DIVISION TAG */}
                <span className="mt-5 w-fit rounded-full bg-[#F8F6F0] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#075B3B]">
                  {item.division}
                </span>

                {/* TITLE */}
                <h3 className="mt-3 min-h-[55px] text-lg font-extrabold leading-6 text-[#263C50] transition-colors group-hover:text-[#075B3B]">
                  <Link href={item.href} className="hover:underline">
                    {item.title}
                  </Link>
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 text-[13px] leading-7 text-[#526577]">
                  {item.description}
                </p>

                {/* SERVICE LIST */}
                <div className="mt-5 space-y-3 border-t border-[#E8EAE5] pt-5">
                  <p className="mb-4 text-[9px] font-extrabold uppercase tracking-[0.17em] text-[#647586]">
                    Key Capabilities
                  </p>

                  {item.services.map((service) => (
                    <div
                      key={service}
                      className="flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />

                      <span className="text-xs font-medium leading-5 text-[#526577]">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CARD CTA */}
                <div className="mt-auto pt-7">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#075B3B] transition-all group-hover:gap-3"
                  >
                    Explore Solution
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white p-8 text-center shadow-[0_12px_40px_rgba(38,60,80,0.05)] sm:p-12">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#075B3B]">
            Your Vision. Our Technology. Your Growth.
          </p>

          <h3 className="mt-5 text-2xl font-extrabold text-[#263C50] sm:text-3xl">
            Have a Project in Mind?
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#526577]">
            Whether you need AI development, custom software engineering, SaaS,
            CRM, ERP, OPV Connect communication infrastructure, digital growth,
            or strategic branding, let&apos;s build the right ecosystem for your
            business.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-[#075B3B] px-7 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#06472F]"
            >
              Let&apos;s Build With OPV
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call"
              variant="pill-outline"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
