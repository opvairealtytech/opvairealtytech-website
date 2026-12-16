import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/schema";
import JsonLd from "@/app/components/shared/JsonLd";
import CalendlyButton from "@/app/components/contact/CalendlyButton";
import {
  Plane,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  CalendarDays,
  Bot,
  Smartphone,
  TrendingUp,
  Workflow,
  Users,
  Building2,
  MessageCircle,
  MapPin,
} from "lucide-react";

const PAGE_URL = `${SITE_CONFIG.url}/industries/travel-tourism`;

export const metadata: Metadata = {
  title: "Hospitality, Travel & Tourism Technology Solutions",
  description:
    "Hospitality booking portals, travel websites, tourism apps, travel CRM, AI concierge chatbots, booking automation and digital marketing solutions for hospitality and travel businesses in India.",
  alternates: {
    canonical: "/industries/travel-tourism",
  },
  openGraph: {
    title: "Hospitality, Travel & Tourism Technology Solutions | OPV AI Realty Tech",
    description:
      "Digital platforms, AI automation and growth solutions for hotels, hospitality brands, travel agencies, and tour operators.",
    url: PAGE_URL,
    type: "website",
  },
};

const services = [
  {
    icon: Globe2,
    title: "Hospitality & Travel Web Portals",
    description:
      "Fast, mobile-first websites for hotels, resorts, and tour operators featuring room/package catalogs, seasonal landing pages, and direct enquiry capture.",
  },
  {
    icon: CalendarDays,
    title: "Booking & Itinerary Workflows",
    description:
      "Custom reservation intake, multi-day tour customization requests, availability calendars, and automated booking confirmation workflows.",
  },
  {
    icon: Smartphone,
    title: "Traveller & Guest Mobile Apps",
    description:
      "Mobile applications for trip discovery, digital itineraries, check-in details, local recommendations, and direct support messaging.",
  },
  {
    icon: Bot,
    title: "AI Travel & Concierge Assistants",
    description:
      "24/7 AI assistants trained on your packages, room policies, visa checklists, and FAQs with instant escalation to travel advisors.",
  },
  {
    icon: Users,
    title: "Travel CRM & Partner Portals",
    description:
      "Centralized enquiry pipelines, automated follow-up reminders, B2B travel agent sub-portals, and repeat-traveller segmentation.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp, SMS & OTP via OPV Connect",
    description:
      "Deliver instant itinerary PDFs, booking OTPs, check-in reminders, and seasonal broadcast offers across WhatsApp and SMS.",
  },
];

const workflows = [
  {
    number: "01",
    title: "Discovery to Direct Booking",
    challenge:
      "High reliance on third-party OTAs reduces margin and limits direct guest relationships.",
    solution:
      "SEO/AEO/GEO-structured destination and stay pages paired with fast direct enquiry and reservation flows.",
  },
  {
    number: "02",
    title: "Automated Itinerary & Quote Follow-Up",
    challenge:
      "Enquiries submitted after hours or across Instagram, WhatsApp, and web forms often go cold before an advisor replies.",
    solution:
      "Unified CRM intake triggers instant WhatsApp acknowledgements, collects travel dates and group size, and assigns the lead to the right desk.",
  },
  {
    number: "03",
    title: "Pre-Arrival & On-Trip Guest Communication",
    challenge:
      "Manual confirmation calls and scattered email threads create friction around check-in timings and transfers.",
    solution:
      "Automated pre-arrival reminders, digital check-in links, pickup alerts, and post-stay feedback requests.",
  },
];

const segments = [
  {
    icon: Building2,
    title: "Hotels, Resorts & Boutique Stays",
    detail:
      "Direct booking websites, room comparison portals, guest messaging automation, and reputation growth.",
  },
  {
    icon: MapPin,
    title: "Tour Operators & Destination Management",
    detail:
      "Custom itinerary portals, seasonal package showcases, group enquiry workflows, and partner tracking.",
  },
  {
    icon: Plane,
    title: "Travel Agencies & Corporate Desks",
    detail:
      "Centralized travel CRM, quote follow-up pipelines, document checklists, and WhatsApp client updates.",
  },
  {
    icon: TrendingUp,
    title: "Experiential & Wellness Retreats",
    detail:
      "Program scheduling, slot reservations, automated onboarding sequences, and search/AI visibility.",
  },
];

const benefits = [
  "Capture direct bookings and reduce manual spreadsheet coordination",
  "Respond to package and room enquiries in seconds via AI and WhatsApp",
  "Give travel advisors a clean CRM pipeline from enquiry to trip completion",
  "Connect booking confirmations, reminders, and invoices across channels",
  "Strengthen organic search visibility for destination and stay queries",
];

const faqs = [
  {
    question: "Can OPV build direct booking websites for hotels and tour operators?",
    answer:
      "Yes. We engineer custom hospitality and travel portals with structured package/room catalogs, mobile-first enquiry flows, payment or booking gateway integrations, and technical SEO.",
  },
  {
    question: "How does AI help travel agencies without losing the personal touch?",
    answer:
      "AI assistants handle repetitive initial questions—dates, destination options, inclusions, and document checklists—then pass structured trip preferences directly to your human travel consultants.",
  },
  {
    question: "Can WhatsApp and SMS booking updates be automated?",
    answer:
      "Yes. Through OPV Connect or custom API integrations, booking confirmations, itinerary PDFs, check-in reminders, and OTP verifications can trigger automatically from your CRM or booking engine.",
  },
];

export default function TravelTourismPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        name: "Hospitality, Travel & Tourism Technology Solutions",
        url: PAGE_URL,
        description:
          "Hospitality booking portals, travel CRM, AI concierge workflows, and digital growth solutions.",
      },
      buildBreadcrumbSchema([
        { name: "Home", item: "/" },
        { name: "Industries", item: "/industries" },
        { name: "Hospitality, Travel & Tourism", item: "/industries/travel-tourism" },
      ]),
      buildFaqSchema(faqs),
    ],
  };

  return (
    <main className="bg-white text-[#263C50]">
      <JsonLd data={schema} />

      {/* HERO */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap gap-2 text-xs text-[#647586]"
          >
            <Link href="/" className="hover:text-[#075B3B]">
              Home
            </Link>
            <span>/</span>
            <Link href="/industries" className="hover:text-[#075B3B]">
              Industries
            </Link>
            <span>/</span>
            <span aria-current="page" className="font-semibold text-[#075B3B]">
              Hospitality, Travel &amp; Tourism
            </span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
              <Plane className="h-4 w-4" />
              Hospitality, Travel &amp; Tourism
            </div>

            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Smarter Hospitality &amp; Travel.
              <span className="mt-2 block text-[#075B3B]">
                Connected Guest Experiences.
              </span>
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-8 text-[#526577] sm:text-lg">
              OPV AI Realty Tech designs direct booking portals, travel CRM
              systems, AI concierge assistants, and omnichannel guest
              communication workflows for hotels, resorts, tour operators, and
              travel agencies across India.
            </p>

            <div className="mt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
              >
                Discuss Your Hospitality Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="#travel-solutions"
                className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B]"
              >
                Explore Capabilities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section id="travel-solutions" className="scroll-mt-24 py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Core Capabilities
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Digital Systems for Hospitality, Travel &amp; Tourism
            </h2>
            <p className="mt-5 leading-8 text-[#526577]">
              Connect guest discovery, booking intake, travel advisor CRM, and
              automated WhatsApp/SMS notifications into one reliable workflow.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#E5E9E3] bg-white p-5 transition hover:border-[#075B3B]/30 hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-[#526577]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRY WORKFLOWS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
              Operational Workflows
            </p>
            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Solving Real Hospitality &amp; Travel Bottlenecks
            </h2>
          </div>

          <div className="mt-5 grid gap-4 sm:gap-5 lg:grid-cols-3">
            {workflows.map((wf) => (
              <article
                key={wf.number}
                className="rounded-2xl border border-[#E5E9E3] bg-white p-5"
              >
                <span className="text-xs font-extrabold text-[#C6A052]">
                  {wf.number}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-[#263C50]">
                  {wf.title}
                </h3>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#647586]">
                  Challenge
                </p>
                <p className="mt-1 text-sm leading-6 text-[#526577]">
                  {wf.challenge}
                </p>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#075B3B]">
                  OPV Solution
                </p>
                <p className="mt-1 text-sm leading-6 text-[#526577]">
                  {wf.solution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEGMENTS & BENEFITS */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid gap-5 lg:grid-cols-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Who We Serve
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
                Built for Hospitality &amp; Travel Operators
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {segments.map((seg) => {
                  const Icon = seg.icon;
                  return (
                    <div
                      key={seg.title}
                      className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                    >
                      <Icon className="h-6 w-6 text-[#075B3B]" />
                      <h3 className="mt-3 text-sm font-extrabold text-[#263C50]">
                        {seg.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-[#526577]">
                        {seg.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <Workflow className="h-10 w-10 text-[#075B3B]" />
              <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                Key Operational Outcomes
              </h2>
              <p className="mt-4 leading-7 text-[#526577]">
                Replace fragmented booking spreadsheets and delayed email chains
                with connected systems built around traveller responsiveness.
              </p>

              <div className="mt-4 space-y-3.5">
                {benefits.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#075B3B]" />
                    <span className="text-sm font-semibold leading-6">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS & RELATED SOLUTIONS */}
      <section className="border-y border-[#E5E9E3] bg-[#F8F6F0] py-8">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-[#263C50]">
                Hospitality &amp; Travel Technology FAQs
              </h2>

              <div className="mt-4 space-y-4">
                {faqs.map((faq) => (
                  <article
                    key={faq.question}
                    className="rounded-2xl border border-[#E5E9E3] bg-white p-4 sm:p-5"
                  >
                    <h3 className="text-base font-extrabold text-[#263C50]">
                      {faq.question}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-[#526577]">
                      {faq.answer}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-3xl border border-[#E5E9E3] bg-white p-4 sm:p-5">
              <h2 className="text-xl font-extrabold text-[#263C50]">
                Related Solutions
              </h2>
              <p className="mt-2 text-sm text-[#526577]">
                Explore the core OPV practices powering hospitality and travel
                deployments:
              </p>
              <div className="mt-4 flex flex-col gap-3">
                <Link
                  href="/solutions/web-mobile-experiences"
                  className="flex items-center justify-between rounded-xl border border-[#E5E9E3] px-4 py-3 text-sm font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
                >
                  Web &amp; Mobile Development
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/solutions/ai-intelligent-automation"
                  className="flex items-center justify-between rounded-xl border border-[#E5E9E3] px-4 py-3 text-sm font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
                >
                  AI &amp; Intelligent Automation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/solutions/opv-connect"
                  className="flex items-center justify-between rounded-xl border border-[#E5E9E3] px-4 py-3 text-sm font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
                >
                  OPV Connect (WhatsApp, SMS &amp; OTP)
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/solutions/digital-growth-marketing"
                  className="flex items-center justify-between rounded-xl border border-[#E5E9E3] px-4 py-3 text-sm font-semibold text-[#075B3B] hover:bg-[#F0F6F1]"
                >
                  Digital Marketing &amp; SEO/AEO/GEO
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-8 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Build Your Next Travel Technology Solution.
          </h2>
          <p className="mt-5 leading-8 text-[#526577]">
            Planning a hospitality booking portal, travel CRM, or AI guest
            concierge? Let&apos;s map your workflow requirements together.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#075B3B] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
            >
              Contact OPV AI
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
