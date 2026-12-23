import Link from "next/link";
import BrandLogo from "./BrandLogo";
import {
  ArrowUpRight,
  Calendar,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Building2,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { FaThreads, FaXTwitter } from "react-icons/fa6";
import { SITE_CONFIG, getMapsUrl, getWhatsAppUrl } from "@/lib/site";
import {
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
} from "@/lib/content/navigation";

const COPYRIGHT_YEAR = new Date().getFullYear();

const MAPS_URL = getMapsUrl();

const WHATSAPP_URL = getWhatsAppUrl(
  "Hello OPV AI Realty Tech, I would like to discuss a business or technology project."
);

const serviceLinks = CORE_SOLUTIONS.map((item) => ({
  label: item.title,
  href: item.href,
}));

const industryLinks = [
  ...CORE_INDUSTRIES.map((item) => ({
    label: item.shortTitle,
    href: item.href,
  })),
  {
    label: "All Industries",
    href: "/industries",
  },
];

const companyLinks = [
  {
    label: "About OPV",
    href: "/about",
  },
  {
    label: "Our Approach",
    href: "/approach",
  },
  {
    label: "Products & Platforms",
    href: "/products",
  },
  {
    label: "Case Studies",
    href: "/case-studies",
  },
  {
    label: "Valued Clients",
    href: "/valued-clients",
  },
  {
    label: "OPV Insights",
    href: "/insights",
  },
  {
    label: "Contact Us",
    href: "/contact",
  },
];

function FooterLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <li>
      <Link
        href={href}
        className="group flex items-start gap-1.5 text-[13px] leading-5 text-[#526577] transition hover:text-[#075B3B]"
      >
        <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6A052] transition-transform group-hover:translate-x-1" />
        <span>{label}</span>
      </Link>
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-[#E5E9E3] bg-[#F8F6F0] text-[#263C50]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* TOP CTA */}
        <div className="border-b border-[#E5E9E3] py-6 lg:py-7">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#075B3B]">
                <Sparkles className="h-3.5 w-3.5" />
                Let&apos;s Build Something Great
              </div>

              <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-3xl lg:text-4xl">
                Have a Business
                <span className="block text-[#075B3B]">
                  Challenge?
                </span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#526577]">
                From AI development and software engineering
                to SaaS, business automation and digital growth,
                let&apos;s build the right technology for your business.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#075B3B] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(7,91,59,0.12)] transition hover:-translate-y-0.5 hover:bg-[#06472F]"
              >
                Book a Consultation

                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-1 gap-6 py-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.95fr_0.7fr_1.85fr] lg:py-7">

          {/* BRAND */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="OPV AI Realty Tech homepage"
              className="group inline-flex items-center"
            >
              <BrandLogo
                size="footer"
                className="transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>

            <p className="mt-3 max-w-sm text-[13px] font-bold leading-5 text-[#263C50]">
              Your End-to-End AI, Technology, Communication &amp; Business Growth
              Partner in Hyderabad, India.
            </p>

            <p className="mt-2.5 max-w-sm text-[13px] leading-6 text-[#526577]">
              OPV AI Realty Tech delivers artificial intelligence, custom
              software, SaaS, cloud, CRM, ERP, Data BI, cybersecurity, OPV
              Connect CPaaS, digital growth, and personal &amp; corporate brand
              strategy across Hyderabad, Telangana, and India.
            </p>

            {/* BRAND KEYWORDS - SEO/GEO/AEO OPTIMIZED LINKS */}
            <nav className="mt-3 flex max-w-sm flex-wrap gap-1.5" aria-label="Core services">
              {[
                { label: "AI & Agents", href: "/solutions/ai-intelligent-automation" },
                { label: "Software", href: "/solutions/software-engineering" },
                { label: "SaaS & Cloud", href: "/solutions/saas-cloud-devops" },
                { label: "CRM & ERP", href: "/solutions/crm-erp-business-systems" },
                { label: "Data & BI", href: "/solutions/data-business-intelligence" },
                { label: "Web & Mobile", href: "/solutions/web-mobile-experiences" },
                { label: "Security", href: "/solutions/cybersecurity-it-solutions" },
                { label: "Digital Growth", href: "/solutions/digital-growth-marketing" },
                { label: "OPV Connect", href: "/solutions/opv-connect" },
                { label: "Brand Strategy", href: "/solutions/exclusive-branding" },
                { label: "SEO", href: "/services/seo-services" },
                { label: "GEO", href: "/services/seo-services" },
                { label: "AEO", href: "/services/seo-services" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-full border border-[#E5E9E3] bg-white px-2.5 py-1 text-[10px] font-medium text-[#526577] transition hover:border-[#075B3B] hover:bg-[#F0F6F1] hover:text-[#075B3B]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* SOCIAL MEDIA ICONS */}
            <div className="mt-4">
              <p className="mb-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#647586]">
                Connect With OPV AI
              </p>

              <div className="flex items-center gap-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="h-5 w-5" />
                </a>

                <a
                  href="https://www.instagram.com/opvai_realtytech/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="Instagram"
                >
                  <FaInstagram className="h-5 w-5" />
                </a>

                <a
                  href="https://www.facebook.com/profile.php?id=61597857032642"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="h-5 w-5" />
                </a>

                <a
                  href="https://x.com/opvairealtytech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="X"
                >
                  <FaXTwitter className="h-5 w-5" />
                </a>

                <a
                  href="https://www.linkedin.com/in/opv-ai-realty-tech-pvt-ltd-8b8a76449/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="h-5 w-5" />
                </a>

                <a
                  href="https://www.youtube.com/@OPVAIREALTYTECH"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="YouTube"
                >
                  <FaYoutube className="h-5 w-5" />
                </a>

                <a
                  href="https://www.threads.com/@opvai_realtytech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#075B3B]/20 bg-white p-2.5 text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  aria-label="Threads"
                >
                  <FaThreads className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* SOLUTIONS */}
          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#263C50]">
              Our Solutions
            </h3>

            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <FooterLink
                  key={item.label}
                  label={item.label}
                  href={item.href}
                />
              ))}
            </ul>
          </div>

          {/* INDUSTRIES */}
          <div>
            <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#263C50]">
              Industries
            </h3>

            <ul className="space-y-2.5">
              {industryLinks.map((item) => (
                <FooterLink
                  key={item.label}
                  label={item.label}
                  href={item.href}
                />
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE: COMPANY & GET IN TOUCH SIDE-BY-SIDE */}
          <div className="grid grid-cols-1 gap-6 sm:col-span-2 sm:grid-cols-2 sm:gap-5 lg:col-span-1">

            {/* COMPANY */}
            <div>
              <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#263C50]">
                Company
              </h3>

              <ul className="space-y-2.5">
                {companyLinks.map((item) => (
                  <FooterLink
                    key={item.label}
                    label={item.label}
                    href={item.href}
                  />
                ))}
              </ul>
            </div>

            {/* GET IN TOUCH */}
            <div>
              <h3 className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#263C50]">
                Get In Touch
              </h3>

              <div className="space-y-3">
                {/* COMPANY NAME */}
                <div className="flex items-start gap-2.5 text-[13px] leading-5">
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />

                  <div>
                    <p className="font-bold text-[#263C50]">
                      OPV AI REALTY TECH PVT LTD
                    </p>

                    <p className="mt-0.5 text-[11px] leading-4 text-[#647586]">
                      AI-Powered Business Technology &amp; Growth Platform
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-start gap-2.5 text-[13px] leading-5 text-[#526577] transition hover:text-[#075B3B]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                  <span>{SITE_CONFIG.displayPhones}</span>
                </a>

                {/* EMAIL */}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-2.5 break-all text-[13px] leading-5 text-[#526577] transition hover:text-[#075B3B]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                {/* CIN */}
                <div className="flex items-start gap-2.5 text-[13px] leading-5 text-[#526577]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                  <span>
                    <span className="font-semibold text-[#263C50]">CIN</span>{" "}
                    {SITE_CONFIG.cin}
                  </span>
                </div>

                {/* OFFICE ADDRESS */}
                <div className="flex items-start gap-2.5 text-[13px] leading-5 text-[#526577]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />

                  <div>
                    <p className="font-semibold text-[#263C50]">
                      Office Address
                    </p>

                    <p className="mt-0.5 text-xs leading-5">
                      #101, Road No: 10, Jaya Kesav Avenue,
                      <br />
                      Kakatiya Hills, Madhapur, Hyderabad.
                    </p>

                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#075B3B] transition hover:underline"
                    >
                      Get Directions
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* CALENDLY SCHEDULE */}
                <a
                  href={SITE_CONFIG.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-[13px] leading-5 text-[#526577] transition hover:text-[#075B3B]"
                >
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#075B3B]" />
                  <span>
                    <span className="block font-semibold text-[#263C50]">
                      Book 30-Min Consultation
                    </span>
                    <span className="text-[11px] text-[#647586]">
                      {SITE_CONFIG.consultationHours}
                    </span>
                  </span>
                </a>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#075B3B]/20 bg-white px-3 py-2 text-xs font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
                  >
                    Contact Our Team
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href={SITE_CONFIG.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#075B3B] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#06472F]"
                  >
                    Schedule Call
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OPV ECOSYSTEM */}
        <div className="border-y border-[#E5E9E3] py-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#647586]">
                Part of the OPV Ecosystem
              </p>

              <Link
                href="https://www.openplotsandvillas.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex flex-wrap items-center gap-2 text-sm font-bold text-[#263C50] transition hover:text-[#075B3B]"
              >
                Open Plots &amp; Villas

                <span className="text-xs font-medium text-[#647586]">
                  AI-Powered Real Estate Discovery Portal
                </span>

                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="inline-flex items-center gap-2 text-xs text-[#526577]">
              <ShieldCheck className="h-4 w-4 text-[#075B3B]" />
              Building Technology for Businesses Across Industries
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-xs leading-6 text-[#526577]">
              © {COPYRIGHT_YEAR}{" "}
              <span className="font-semibold text-[#263C50]">
                OPV AI Realty Tech Private Limited.
              </span>{" "}
              All rights reserved.
            </p>

            <p className="mt-1 text-[10px] text-[#647586]">
              AI-Powered Business Technology &amp; Growth Platform
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#526577]">
            <Link
              href="/privacy-policy"
              className="transition hover:text-[#075B3B]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="transition hover:text-[#075B3B]"
            >
              Terms &amp; Conditions
            </Link>

            <Link
              href="/contact"
              className="transition hover:text-[#075B3B]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
