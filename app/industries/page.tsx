import type { Metadata } from "next";
import Link from "next/link";
import CalendlyButton from "../components/contact/CalendlyButton";
import {
  ArrowRight,
  Building2,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Factory,
  Landmark,
  Home,
  Truck,
  Monitor,
  Plane,
  Layers3,
  Workflow,
  CheckCircle2,
  Lightbulb,
  Code2,
  TrendingUp,
} from "lucide-react";
import JsonLd from "@/app/components/shared/JsonLd";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Industries We Serve | AI & Technology Solutions | OPV AI Realty Tech",
  description:
    "Discover industry-focused technology solutions from OPV AI Realty Tech across 10 industries, including AI automation, custom software, SaaS, CRM, ERP and digital transformation for businesses.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: "Industries We Serve | OPV AI Realty Tech",
    description:
      "Explore technology, AI automation and digital solutions designed around the needs of different industries.",
    url: `${SITE_CONFIG.url}/industries`,
    siteName: "OPV AI Realty Tech",
    type: "website",
  },
};

const industries = [
  {
    icon: Landmark,
    number: "01",
    title: "Banking, Finance & Professional Services",
    description:
      "Digital systems for financial firms and service providers that need structured customer, operational and compliance-ready workflows.",
    solutions: [
      "CRM development",
      "Client management platforms",
      "Workflow automation",
      "Reporting dashboards",
      "Website and digital presence",
    ],
    href: "/industries/banking-finance",
  },
  {
    icon: GraduationCap,
    number: "02",
    title: "Education & E-Learning",
    description:
      "Technology solutions for educational institutions, training providers and digital learning businesses.",
    solutions: [
      "Educational websites",
      "Learning management platforms",
      "Student management systems",
      "Online course platforms",
      "Enquiry and admission workflows",
    ],
    href: "/industries/education",
  },
  {
    icon: Layers3,
    number: "03",
    title: "Enterprise & Corporate",
    description:
      "Integrated enterprise software, cross-department automation and custom reporting architecture for larger organizations.",
    solutions: [
      "Enterprise CRM & ERP systems",
      "Custom internal platforms",
      "Cross-system API integrations",
      "Business intelligence & analytics",
      "Security & cloud architecture",
    ],
    href: "/industries/enterprise-corporate",
  },
  {
    icon: HeartPulse,
    number: "04",
    title: "Healthcare",
    description:
      "Digital application concepts and business systems for healthcare organizations, clinics and service providers.",
    solutions: [
      "Healthcare websites",
      "Appointment management systems",
      "Patient enquiry workflows",
      "Administrative dashboards",
      "Business process automation",
    ],
    href: "/industries/healthcare",
  },
  {
    icon: Plane,
    number: "05",
    title: "Hospitality, Travel & Tourism",
    description:
      "Digital booking websites, hospitality portals, travel CRM systems and AI customer assistants for tour operators and hospitality businesses.",
    solutions: [
      "Hotel & travel agency booking portals",
      "Online booking & reservation workflows",
      "Travel & hospitality CRM tracking",
      "AI guest & traveller chat assistants",
      "Hospitality SEO & digital growth",
    ],
    href: "/industries/travel-tourism",
  },
  {
    icon: Monitor,
    number: "06",
    title: "IT & Technology",
    description:
      "Software engineering, cloud solutions and digital product development for technology companies and IT service providers.",
    solutions: [
      "Custom software development",
      "SaaS platforms",
      "Cloud application development",
      "AI-powered applications",
      "API and system integration",
    ],
    href: "/industries/it-technology",
  },
  {
    icon: Truck,
    number: "07",
    title: "Logistics & Transportation",
    description:
      "Connected software concepts for logistics providers, transportation businesses and organizations managing operational workflows.",
    solutions: [
      "Fleet management applications",
      "Order and delivery workflows",
      "Tracking system integrations",
      "Operations dashboards",
      "Customer communication automation",
    ],
    href: "/industries/logistics",
  },
  {
    icon: Factory,
    number: "08",
    title: "Manufacturing & Industrial",
    description:
      "Software and automation solutions that support manufacturing operations, internal workflows and business information management.",
    solutions: [
      "Business management software",
      "Inventory and order workflows",
      "Operational dashboards",
      "Custom ERP applications",
      "Data integration",
    ],
    href: "/industries/manufacturing",
  },
  {
    icon: Home,
    number: "09",
    title: "Real Estate & Property",
    description:
      "Digital platforms and technology solutions for property businesses, real estate developers, brokers and property management teams.",
    solutions: [
      "Real estate websites and portals",
      "Property management platforms",
      "Lead management and CRM systems",
      "Property enquiry automation",
      "Digital marketing and SEO",
    ],
    href: "/industries/real-estate",
  },
  {
    icon: ShoppingCart,
    number: "10",
    title: "Retail & E-Commerce",
    description:
      "Digital commerce solutions that help retailers manage online customer experiences, product information and business workflows.",
    solutions: [
      "E-commerce website development",
      "Online ordering systems",
      "Inventory management integration",
      "Customer management systems",
      "Sales and reporting dashboards",
    ],
    href: "/industries/retail-ecommerce",
  },
];

const capabilities = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Applications and software systems designed around industry-specific business requirements.",
  },
  {
    icon: Workflow,
    title: "AI & Business Automation",
    description:
      "Intelligent workflows and automation opportunities for repetitive business activities.",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth & SEO",
    description:
      "Website optimization, content strategy and digital growth support for online visibility.",
  },
  {
    icon: Building2,
    title: "CRM & ERP Solutions",
    description:
      "Business management applications to organize customers, operations and internal processes.",
  },
];

const faqs = [
  {
    question: "Which industries does OPV AI Realty Tech serve?",
    answer:
      "OPV's industry focus covers real estate, retail and e-commerce, healthcare, education, manufacturing, banking and finance, hospitality, travel and tourism, logistics, startups and SMEs, enterprise organizations and IT and technology.",
  },
  {
    question: "Does OPV provide industry-specific software development?",
    answer:
      "OPV offers custom software development and digital solution services planned around an organization's industry, business processes and technical requirements.",
  },
  {
    question: "Does OPV specialize only in real estate technology?",
    answer:
      "No. OPV AI Realty Tech is positioned as a broader AI and business technology company. Real estate is an important industry focus, alongside other business sectors.",
  },
  {
    question: "Can OPV develop custom applications for different industries?",
    answer:
      "Custom web applications, mobile applications, SaaS platforms, CRM systems and automation workflows can be scoped according to project requirements.",
  },
  {
    question: "Can businesses combine multiple OPV services?",
    answer:
      "Yes. Depending on project scope, businesses can combine services such as software development, AI automation, cloud solutions, CRM, ERP and digital growth.",
  },
  {
    question: "How can I discuss a technology project for my industry?",
    answer:
      "Contact OPV AI Realty Tech and share your industry, business objectives, current challenges and the type of digital solution you are considering.",
  },
];

export default function IndustriesPage() {
  const faqSchema = buildFaqSchema(faqs);
  const breadcrumbSchema = buildBreadcrumbSchema(
    [
      { name: "Home", item: "/" },
      { name: "Industries", item: "/industries" },
    ],
    `${SITE_CONFIG.url}/industries#breadcrumb`
  );

  return (
    <main className="bg-white text-[#263C50]">
      {/* STRUCTURED DATA */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [faqSchema, breadcrumbSchema],
        }}
      />

      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-7 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Industries
            </span>
          </nav>

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            <Building2 className="h-4 w-4" />
            Industries We Serve
          </div>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-5xl lg:text-6xl">
            AI &amp; Technology Solutions
            <span className="mt-2 block text-[#075B3B]">
              Across Industries
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#526577] sm:text-lg">
            Every industry has different challenges and opportunities. OPV AI
            Realty Tech builds intelligent software, automation and digital
            solutions shaped around the operations of modern businesses.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Discuss Your Industry Needs
              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/solutions"
              className="inline-flex items-center justify-center rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
            >
              Explore Our Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Industry-Focused Technology
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
              Technology That Adapts to Your Industry
            </h2>

            <p className="mt-6 leading-8 text-[#526577]">
              Businesses operate differently across industries. Their customers,
              workflows, information systems and operational requirements are
              rarely the same.
            </p>

            <p className="mt-5 leading-8 text-[#526577]">
              OPV AI Realty Tech brings together software engineering, AI,
              automation, cloud technology and digital growth capabilities to
              address specific business requirements.
            </p>

            <p className="mt-5 leading-8 text-[#526577]">
              Our approach begins with understanding the business problem and
              identifying suitable technology solutions rather than applying the
              same system to every industry.
            </p>
          </div>

          <div className="rounded-3xl bg-[#075B3B] p-8 text-white shadow-[0_18px_50px_rgba(7,91,59,0.16)] sm:p-10">
            <Lightbulb className="h-12 w-12 text-[#C6A052]" />

            <h3 className="mt-7 text-2xl font-extrabold sm:text-3xl">
              Understand the Industry.
              <span className="block text-[#C6A052]">
                Build the Right Solution.
              </span>
            </h3>

            <p className="mt-5 leading-8 text-white/80">
              From business applications to intelligent automation, explore
              digital solutions aligned with your organization&apos;s
              objectives.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Industry-focused software solutions",
                "AI and automation capabilities",
                "Connected digital platforms",
                "Business growth technology",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C6A052]" />
                  <span className="text-sm font-medium text-white/90">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INDUSTRIES GRID */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Industries &amp; Business Sectors
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Explore the Industries We Serve
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Discover how software, automation and digital solutions can
              support different business sectors.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  key={industry.number}
                  className="group flex flex-col rounded-2xl border border-[#E5E9E3] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_18px_45px_rgba(38,60,80,0.08)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>

                    <span className="text-sm font-extrabold text-[#C6A052]">
                      {industry.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-[#263C50]">
                    {industry.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#526577]">
                    {industry.description}
                  </p>

                  <div className="mt-6 border-t border-[#E5E9E3] pt-5">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#075B3B]">
                      Relevant Solutions
                    </h4>

                    <ul className="mt-4 space-y-2.5">
                      {industry.solutions.map((solution) => (
                        <li
                          key={solution}
                          className="flex items-start gap-2 text-sm text-[#526577]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={industry.href}
                    className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold text-[#075B3B] transition group-hover:gap-3"
                  >
                    Explore Industry
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Our Technology Capabilities
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              One Technology Partner. Multiple Capabilities.
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Combine relevant technology services to address your business
              requirements and digital transformation goals.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-[#E5E9E3] bg-white p-6 transition hover:-translate-y-1 hover:border-[#075B3B]/30 hover:shadow-[0_14px_35px_rgba(38,60,80,0.07)]"
                >
                  <div className="inline-flex rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                    <Icon className="h-7 w-7" />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[#263C50]">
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

      {/* REAL ESTATE FOCUS */}
      <section className="bg-[#075B3B] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#C6A052]">
              Our Flagship Industry Focus
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Real Estate Technology &amp; Digital Platforms
            </h2>

            <p className="mt-6 leading-8 text-white/80">
              Real estate is an important industry focus within OPV&apos;s
              technology ecosystem. Digital property platforms bring property
              information, customer enquiries and business workflows together.
            </p>

            <p className="mt-5 leading-8 text-white/80">
              Through our real estate technology focus, we support property
              businesses with digital experiences, application development,
              customer management and automation solutions.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-white"
            >
              Discuss a Real Estate Project
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm sm:p-10">
            <Home className="h-12 w-12 text-[#C6A052]" />

            <h3 className="mt-7 text-2xl font-extrabold">
              Real Estate Technology Solutions
            </h3>

            <div className="mt-7 space-y-4">
              {[
                "Property websites and digital portals",
                "Mobile application development",
                "Property enquiry management",
                "Real estate CRM workflows",
                "Lead generation and digital growth",
                "AI-assisted business automation",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C6A052]" />
                  <span className="text-sm text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHY OPV */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Why OPV AI Realty Tech
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Technology Aligned with Business Objectives
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Business-First Thinking",
                text: "Start with the business challenge and identify relevant technology options.",
              },
              {
                title: "Connected Capabilities",
                text: "Bring software, AI, automation and digital growth services together where needed.",
              },
              {
                title: "Flexible Solutions",
                text: "Plan applications and systems around the scope and requirements of each project.",
              },
              {
                title: "Growth-Oriented Approach",
                text: "Consider maintainability and future business requirements during solution planning.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-6"
              >
                <CheckCircle2 className="h-7 w-7 text-[#075B3B]" />

                <h3 className="mt-5 text-lg font-extrabold text-[#263C50]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 sm:px-10">
          <div className="mb-12 text-center">
            <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Common Questions
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
              Industries We Serve FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-6"
              >
                <h3 className="text-base font-extrabold text-[#263C50]">
                  {faq.question}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-6 pb-24 sm:px-10">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] px-7 py-14 text-center sm:px-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#075B3B]">
            <Lightbulb className="h-7 w-7" />
          </div>

          <h2 className="mt-6 text-3xl font-extrabold text-[#263C50] sm:text-4xl">
            Let&apos;s Build the Right Technology for Your Industry
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-[#526577]">
            Tell us about your industry, business challenges and digital goals.
            Let&apos;s explore how OPV AI Realty Tech can support your next
            project.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Talk to Our Team
              <ArrowRight className="h-5 w-5" />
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
