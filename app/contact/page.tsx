import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG, getMapsUrl, getWhatsAppUrl } from "@/lib/site";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "../components/shared/JsonLd";
import ContactFormPanel from "../components/contact/ContactFormPanel";
import CalendlyButton from "../components/contact/CalendlyButton";
import CalendlyEmbed from "../components/contact/CalendlyEmbed";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Us | OPV AI Realty Tech Private Limited",
  },
  description:
    "Contact OPV AI Realty Tech Private Limited in Hyderabad for AI development, custom software engineering, SaaS, CRM, ERP, OPV Connect, Brand Strategy, and digital growth projects.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact OPV AI Realty Tech | Start Your Technology Project",
    description:
      "Connect with our team in Hyderabad for AI, software engineering, automation, OPV Connect, and digital growth solutions.",
    url: "/contact",
    type: "website",
  },
};

const MAP_URL = getMapsUrl();

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello OPV AI Realty Tech, I would like to discuss a technology project."
);

export default function ContactPage() {
  const pageUrl = `${SITE_CONFIG.url}/contact`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "Contact OPV AI Realty Tech Private Limited",
        description:
          "Connect with OPV AI Realty Tech in Hyderabad for AI, software, automation, OPV Connect, and digital growth enquiries.",
        isPartOf: {
          "@id": `${SITE_CONFIG.url}/#website`,
        },
        about: {
          "@id": `${SITE_CONFIG.url}/#organization`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      buildBreadcrumbSchema(
        [
          { name: "Home", item: "/" },
          { name: "Contact Us", item: "/contact" },
        ],
        `${pageUrl}#breadcrumb`
      ),
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#263C50]">
      <JsonLd data={schema} />

      {/* =====================================
          HERO SECTION
      ===================================== */}
      <section className="border-b border-[#E5E9E3] bg-[#F8F6F0]">
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-14 sm:px-10 lg:pb-24 lg:pt-20">
          <nav aria-label="Breadcrumb" className="mb-12">
            <ol className="flex items-center gap-2 text-xs text-[#647586]">
              <li>
                <Link href="/" className="hover:text-[#075B3B]">
                  Home
                </Link>
              </li>

              <li>
                <ChevronRight className="h-3.5 w-3.5" />
              </li>

              <li
                aria-current="page"
                className="font-semibold text-[#075B3B]"
              >
                Contact Us
              </li>
            </ol>
          </nav>

          <div className="grid items-center gap-14 lg:grid-cols-2">
            {/* HERO CONTENT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#075B3B]">
                <MessageCircle className="h-4 w-4" />
                Let&apos;s Connect
              </div>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Let&apos;s Build
                <span className="block text-[#075B3B]">Something Great</span>
                Together.
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-[#526577]">
                Have a business idea, technology requirement or digital
                transformation project in mind?
              </p>

              <p className="mt-4 max-w-xl leading-8 text-[#526577]">
                Connect with OPV AI Realty Tech to explore AI, software
                engineering, SaaS, CRM, automation and digital growth solutions
                tailored to your business requirements.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#schedule-meeting"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#C6A052]/40 bg-[#C6A052]/15 px-7 py-4 text-sm font-bold text-[#263C50] transition hover:border-[#C6A052] hover:bg-[#C6A052]/25"
                >
                  <Calendar className="h-4 w-4 text-[#075B3B]" />
                  Book 30-Min Call
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-7 py-4 text-sm font-bold text-[#075B3B] transition hover:bg-[#F0F6F1]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>

              <p className="mt-8 flex items-center gap-2 text-sm text-[#647586]">
                <MapPin className="h-4 w-4 shrink-0 text-[#075B3B]" />
                {SITE_CONFIG.location}
              </p>
            </div>

            {/* HERO VISUAL */}
            <div className="rounded-3xl border border-[#E5E9E3] bg-white p-7 shadow-[0_20px_60px_rgba(38,60,80,0.07)] sm:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-[#E5E9E3] pb-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#98732F]">
                    {SITE_CONFIG.name}
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold">
                    Let&apos;s Connect Your Vision
                  </h2>
                </div>

                <div className="rounded-xl bg-[#F0F6F1] p-3 text-[#075B3B]">
                  <Sparkles className="h-7 w-7" />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: MessageCircle,
                    title: "Discuss",
                    text: "Share your business idea",
                  },
                  {
                    icon: Building2,
                    title: "Discover",
                    text: "Explore your requirements",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Plan",
                    text: "Define the right approach",
                  },
                  {
                    icon: CheckCircle2,
                    title: "Build",
                    text: "Move towards execution",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-5"
                    >
                      <Icon className="h-7 w-7 text-[#075B3B]" />

                      <h3 className="mt-4 font-extrabold">{item.title}</h3>

                      <p className="mt-2 text-sm leading-6 text-[#526577]">
                        {item.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl bg-[#F0F6F1] p-5">
                <p className="text-sm font-semibold text-[#075B3B]">
                  Build Smarter • Automate Better • Grow Faster
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          CONTACT DETAILS & ENQUIRY FORM
      ===================================== */}
      <section
        id="contact-information"
        className="scroll-mt-24 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
              Contact OPV AI
            </p>

            <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl">
              Let&apos;s Talk About Your Next Project
            </h2>

            <p className="mt-5 leading-8 text-[#526577]">
              Whether you are launching a digital product, modernising
              operations or exploring AI-powered solutions, share your
              requirements with our team.
            </p>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            {/* CONTACT INFORMATION */}
            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  title: "Email Us",
                  description: "For business and project enquiries",
                  value: SITE_CONFIG.email,
                  href: `mailto:${SITE_CONFIG.email}`,
                  external: false,
                },
                {
                  icon: Phone,
                  title: "Call Our Team",
                  description: "Discuss your technology requirements",
                  value: SITE_CONFIG.displayPhone,
                  href: SITE_CONFIG.phoneHref,
                  external: false,
                },
                {
                  icon: Calendar,
                  title: "Schedule via Calendly",
                  description: `${SITE_CONFIG.consultationSlotLabel} (${SITE_CONFIG.consultationHours})`,
                  value: "Book a 30-Minute Meeting",
                  href: SITE_CONFIG.calendlyUrl,
                  external: true,
                },
                {
                  icon: Globe2,
                  title: "Our Website",
                  description: "Explore OPV AI Realty Tech",
                  value: "www.opvairealtytech.com",
                  href: SITE_CONFIG.url,
                  external: true,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-5 rounded-2xl border border-[#E5E9E3] bg-white p-6 transition hover:border-[#075B3B]/30 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-extrabold">{item.title}</h3>

                      <p className="mt-1 text-sm text-[#526577]">
                        {item.description}
                      </p>

                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="mt-3 inline-block break-all text-sm font-bold text-[#075B3B] hover:underline"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                );
              })}

              {/* OFFICE ADDRESS */}
              <div className="flex gap-5 rounded-2xl border border-[#E5E9E3] bg-white p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B]">
                  <MapPin className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-extrabold">Our Office</h3>

                  <p className="mt-3 text-sm leading-8 text-[#526577]">
                    #101, Road No: 10,
                    <br />
                    Jaya Kesav Avenue,
                    <br />
                    Kakatiya Hills, Madhapur,
                    <br />
                    Hyderabad, Telangana, India.
                  </p>

                  <a
                    href={MAP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#075B3B] hover:underline"
                  >
                    Get Directions
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* BUSINESS ENQUIRIES */}
              <div className="flex gap-5 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#075B3B]">
                  <Clock3 className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-extrabold">Business Enquiries &amp; Hours</h3>

                  <p className="mt-2 text-sm leading-7 text-[#526577]">
                    Send your requirements through the enquiry form, book a{" "}
                    {SITE_CONFIG.consultationSlotLabel.toLowerCase()} on Calendly
                    ({SITE_CONFIG.consultationHours}), or contact us by phone or
                    WhatsApp.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#075B3B] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#06472F]"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Team
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <CalendlyButton
                  label="Book on Calendly"
                  variant="gold"
                />
              </div>
            </div>

            {/* ENQUIRY FORM */}
            <ContactFormPanel />
          </div>

          {/* =====================================
              CALENDLY LIVE SCHEDULER
          ===================================== */}
          <div
            id="schedule-meeting"
            className="mt-16 scroll-mt-24 border-t border-[#E5E9E3] pt-16"
          >
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-[#075B3B]">
                  Calendly Scheduling
                </p>

                <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                  Book Your 30-Minute Consultation
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  Select a convenient time slot ({SITE_CONFIG.consultationHours}) to
                  speak directly with our AI, software engineering, OPV Connect,
                  or branding specialists.
                </p>
              </div>

              <CalendlyButton
                label="Open Fullscreen Calendly"
                variant="card-outline"
              />
            </div>

            <CalendlyEmbed />
          </div>
        </div>
      </section>

      {/* =====================================
          FINAL CTA
      ===================================== */}
      <section className="border-t border-[#E5E9E3] bg-[#F8F6F0] py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="rounded-3xl bg-[#075B3B] px-7 py-14 text-center text-white sm:px-12 lg:py-20">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <Sparkles className="h-7 w-7 text-[#E9CF91]" />
            </div>

            <h2 className="mt-7 text-3xl font-extrabold sm:text-4xl">
              Build Smarter. Automate Better.
              <span className="block">Grow Faster.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/80">
              Partner with OPV AI Realty Tech to explore technology solutions
              aligned with your business goals.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C6A052] px-7 py-4 text-sm font-bold text-[#263C50] transition hover:bg-[#D8B76C]"
              >
                Explore Our Solutions
                <ArrowRight className="h-4 w-4" />
              </Link>

              <CalendlyButton
                label="Schedule 30-Min Call"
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

            <div className="mt-12 border-t border-white/20 pt-8">
              <p className="font-bold">{SITE_CONFIG.legalName}</p>

              <p className="mt-3 text-sm leading-7 text-white/70">
                {SITE_CONFIG.address}
              </p>

              <a
                href={SITE_CONFIG.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#E9CF91] hover:underline"
              >
                www.opvairealtytech.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
