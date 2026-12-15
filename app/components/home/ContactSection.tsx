"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CONTACT_SERVICES,
  isEmailJsConfigured,
  submitContactEmail,
  validateContactInput,
} from "@/lib/contact";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Globe2,
  Sparkles,
  Building2,
  BrainCircuit,
  Code2,
  Layers3,
  Workflow,
  ShieldCheck,
  CheckCircle2,
  Send,
  Phone,
  Calendar,
} from "lucide-react";
import CalendlyEmbed from "../contact/CalendlyEmbed";

// ==========================================
// COMPANY & EMAIL CONFIGURATION
// ==========================================

const EMAIL_ADDRESS = SITE_CONFIG.email;

// ==========================================
// ENQUIRY TYPES
// ==========================================

const projectTypes = [
  "New Project",
  "Existing Business Improvement",
  "Technology Consultation",
  "SaaS Product Idea",
  "Business Automation",
  "Long-Term Technology Partnership",
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  projectType: "",
  message: "",
};

// ==========================================
// CONTACT SECTION
// ==========================================

export default function ContactSection() {
  const [activeTab, setActiveTab] = useState<"enquiry" | "calendly">("enquiry");
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
    setFeedback("");
  };

  // ==========================================
  // EMAILJS FORM SUBMISSION
  // ==========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading) return;

    setFeedback("");

    if (!isEmailJsConfigured()) {
      setFeedback(
        "The enquiry service is temporarily unavailable. Please book a call via Calendly or contact our team by email or WhatsApp."
      );
      return;
    }

    const validationError = validateContactInput(form);

    if (validationError) {
      setFeedback(validationError);
      return;
    }

    setLoading(true);

    try {
      await submitContactEmail({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        service: form.service,
        project_type: form.projectType,
        message: form.message,
      });

      setSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setFeedback(
        "Your enquiry could not be sent. Please try again or contact us through WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = getWhatsAppUrl(
    "Hello OPV AI Realty Tech, I would like to enquire about your business technology services."
  );

  const contactOptions = [
    {
      icon: Globe2,
      title: "Corporate Website",
      value: "www.opvairealtytech.com",
      href: SITE_CONFIG.url,
      external: true,
    },
    {
      icon: Mail,
      title: "Business Enquiries",
      value: EMAIL_ADDRESS,
      href: `mailto:${EMAIL_ADDRESS}`,
      external: false,
    },
    {
      icon: Phone,
      title: "Call Our Team",
      value: SITE_CONFIG.displayPhone,
      href: SITE_CONFIG.phoneHref,
      external: false,
    },
    {
      icon: MessageCircle,
      title: "WhatsApp Enquiries",
      value: "Connect with our team",
      href: whatsappUrl,
      external: true,
    },
    {
      icon: Calendar,
      title: "Schedule a Meeting (Calendly)",
      value: `Book 30-Min Call (${SITE_CONFIG.consultationHours})`,
      href: SITE_CONFIG.calendlyUrl,
      external: true,
    },
  ];

  const capabilities = [
    { icon: BrainCircuit, label: "AI & Agents" },
    { icon: Code2, label: "Software Engineering" },
    { icon: Layers3, label: "SaaS & Cloud" },
    { icon: Workflow, label: "CRM, ERP & Automation" },
    { icon: Building2, label: "Data & Web/Mobile" },
    { icon: ShieldCheck, label: "Cybersecurity & IT" },
    { icon: MessageCircle, label: "OPV Connect — CPaaS" },
    { icon: Sparkles, label: "Personal & Corporate Brand Strategy" },
  ];

  const inputClass =
    "w-full rounded-xl border border-[#E5E9E3] " +
    "bg-[#F8F6F0] px-4 py-3.5 text-sm " +
    "text-[#263C50] outline-none transition " +
    "placeholder:text-[#8795A0] " +
    "focus:border-[#075B3B] " +
    "focus:ring-2 focus:ring-[#075B3B]/10";

  const labelClass =
    "mb-2 block text-xs font-bold text-[#263C50]";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 overflow-hidden border-t border-[#E5E9E3] bg-[#F8F6F0] py-16 sm:py-20 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">

        {/* ======================================
            01 — SECTION INTRODUCTION
        ====================================== */}

        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#075B3B]/15 bg-white px-4 py-2">
            <Sparkles className="h-4 w-4 text-[#075B3B]" />

            <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
              Let&apos;s Build With OPV
            </span>
          </div>

          <h2
            id="contact-heading"
            className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-[#263C50] sm:text-4xl lg:text-5xl"
          >
            Have a Business
            <span className="block text-[#075B3B]">
              Challenge?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#526577] sm:text-base">
            Tell us what you want to build, automate or
            grow. Whether you&apos;re launching a digital
            product, implementing AI or transforming
            business operations, let&apos;s explore the
            right technology solution together.
          </p>
        </div>

        {/* ======================================
            02 — CONTACT CONTENT
        ====================================== */}

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

          {/* LEFT COLUMN */}

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
                Start a Conversation
              </p>

              <h3 className="mt-5 text-3xl font-extrabold leading-tight text-[#263C50] sm:text-4xl">
                Let&apos;s Turn Your
                <span className="block text-[#075B3B]">
                  Vision Into Reality.
                </span>
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#526577]">
                Every great digital solution begins
                with understanding the business
                behind it. Share your requirements
                and discover what&apos;s possible.
              </p>

              {/* CONTACT OPTIONS */}

              <div className="mt-10 space-y-6">
                {contactOptions.map((option) => {
                  const Icon = option.icon;

                  return (
                    <div
                      key={option.title}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E5E9E3] bg-white text-[#075B3B]">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-[#263C50]">
                          {option.title}
                        </p>

                        <a
                          href={option.href}
                          target={
                            option.external
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            option.external
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="mt-1 inline-flex items-center gap-1 break-all text-sm font-semibold text-[#075B3B] transition hover:underline"
                        >
                          {option.value}

                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CAPABILITIES CARD */}

            <div className="mt-12 rounded-2xl border border-[#E5E9E3] bg-white p-6 sm:p-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#263C50]">
                What Can We Help You Build?
              </p>

              <div className="mt-6 grid grid-cols-2 gap-5">
                {capabilities.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[#075B3B]" />

                      <span className="text-xs font-medium text-[#526577]">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ======================================
              03 — ENQUIRY FORM & CALENDLY
          ====================================== */}

          <div className="rounded-3xl border border-[#E5E9E3] bg-white p-6 shadow-[0_18px_50px_rgba(38,60,80,0.05)] sm:p-9">

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#263C50] sm:text-2xl">
                  {activeTab === "calendly"
                    ? "Schedule a 30-Minute Call"
                    : "Tell Us About Your Project"}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#526577]">
                  {activeTab === "calendly"
                    ? `Available ${SITE_CONFIG.consultationHours}.`
                    : "Share a few details or book a consultation directly."}
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F6F1] text-[#075B3B] sm:flex">
                {activeTab === "calendly" ? (
                  <Calendar className="h-5 w-5" />
                ) : (
                  <Mail className="h-5 w-5" />
                )}
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Contact options"
              className="mb-7 grid grid-cols-2 gap-2 rounded-2xl border border-[#E5E9E3] bg-[#F8F6F0] p-1.5"
            >
              <button
                suppressHydrationWarning
                type="button"
                role="tab"
                aria-selected={activeTab === "enquiry"}
                onClick={() => setActiveTab("enquiry")}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeTab === "enquiry"
                    ? "bg-[#075B3B] text-white shadow-sm"
                    : "text-[#526577] hover:text-[#263C50]"
                }`}
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>Send Enquiry</span>
              </button>

              <button
                suppressHydrationWarning
                type="button"
                role="tab"
                aria-selected={activeTab === "calendly"}
                onClick={() => setActiveTab("calendly")}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeTab === "calendly"
                    ? "bg-[#075B3B] text-white shadow-sm"
                    : "text-[#526577] hover:text-[#263C50]"
                }`}
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Book A Call (Calendly)</span>
              </button>
            </div>

            {activeTab === "calendly" ? (
              <CalendlyEmbed compact />
            ) : (
              <>
            {/* SUCCESS MESSAGE */}

            {submitted ? (
              <div
                role="status"
                className="rounded-2xl border border-[#075B3B]/20 bg-[#F0F6F1] p-7 text-center"
              >
                <CheckCircle2 className="mx-auto h-14 w-14 text-[#075B3B]" />

                <h4 className="mt-5 text-xl font-extrabold text-[#263C50]">
                  Enquiry Sent Successfully!
                </h4>

                <p className="mt-3 text-sm leading-7 text-[#526577]">
                  Thank you for contacting OPV AI Realty
                  Tech. Your enquiry has been submitted
                  successfully.
                </p>

                <p className="mt-4 break-all text-sm font-bold text-[#075B3B]">
                  {EMAIL_ADDRESS}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={() => setActiveTab("calendly")}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-white px-5 py-3 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F8F6F0]"
                  >
                    <Calendar className="h-4 w-4" />
                    Schedule on Calendly
                  </button>

                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFeedback("");
                    }}
                    className="rounded-xl bg-[#075B3B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#06472F]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                {/* NAME & EMAIL */}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="opv-name"
                      className={labelClass}
                    >
                      Your Name *
                    </label>

                    <input
                      suppressHydrationWarning
                      id="opv-name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      value={form.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="opv-email"
                      className={labelClass}
                    >
                      Business Email *
                    </label>

                    <input
                      suppressHydrationWarning
                      id="opv-email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={form.email}
                      onChange={(e) =>
                        updateField("email", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* PHONE & COMPANY */}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="opv-phone"
                      className={labelClass}
                    >
                      Phone Number *
                    </label>

                    <input
                      suppressHydrationWarning
                      id="opv-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      maxLength={20}
                      value={form.phone}
                      onChange={(e) =>
                        updateField("phone", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="opv-company"
                      className={labelClass}
                    >
                      Company / Organization
                    </label>

                    <input
                      suppressHydrationWarning
                      id="opv-company"
                      type="text"
                      autoComplete="organization"
                      maxLength={150}
                      value={form.company}
                      onChange={(e) =>
                        updateField("company", e.target.value)
                      }
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* SERVICE SELECTION */}

                <div>
                  <label
                    htmlFor="opv-service"
                    className={labelClass}
                  >
                    What Service Are You Looking For? *
                  </label>

                  <select
                    suppressHydrationWarning
                    id="opv-service"
                    required
                    value={form.service}
                    onChange={(e) =>
                      updateField("service", e.target.value)
                    }
                    className={inputClass}
                  >
                    {CONTACT_SERVICES.map((service) => (
                      <option
                        key={service}
                        value={service}
                      >
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ENQUIRY TYPE */}

                <div>
                  <label
                    htmlFor="opv-project-type"
                    className={labelClass}
                  >
                    Enquiry Type *
                  </label>

                  <select
                    suppressHydrationWarning
                    id="opv-project-type"
                    required
                    value={form.projectType}
                    onChange={(e) =>
                      updateField(
                        "projectType",
                        e.target.value
                      )
                    }
                    className={inputClass}
                  >
                    {projectTypes.map((type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* PROJECT REQUIREMENTS */}

                <div>
                  <label
                    htmlFor="opv-message"
                    className={labelClass}
                  >
                    Tell Us About Your Requirements *
                  </label>

                  <textarea
                    suppressHydrationWarning
                    id="opv-message"
                    required
                    minLength={10}
                    maxLength={3000}
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      updateField("message", e.target.value)
                    }
                    className={`${inputClass} resize-y leading-7`}
                  />
                </div>

                {/* ERROR / FEEDBACK */}

                {feedback && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#C6A052]/30 bg-[#F8F6F0] p-4 text-xs leading-6 text-[#8A6028]"
                  >
                    {feedback}
                  </p>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  suppressHydrationWarning
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#075B3B] px-6 py-4 text-sm font-extrabold text-white transition duration-300 hover:bg-[#06472F] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Sending Your Enquiry...
                    </>
                  ) : (
                    <>
                      Send Project Enquiry

                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                {/* PRIVACY NOTICE */}

                <p className="text-center text-xs leading-6 text-[#647586]">
                  Your information will be used to respond
                  to your business enquiry. Please avoid
                  including passwords, financial credentials
                  or other sensitive information.
                </p>

                <p className="text-center text-xs text-[#647586]">
                  Prefer a live consultation?{" "}
                  <a
                    href={SITE_CONFIG.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-[#075B3B] hover:underline"
                  >
                    Book 30-Min Call on Calendly ({SITE_CONFIG.consultationHours})
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {" · "}
                  Read our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-bold text-[#075B3B] hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            )}
              </>
            )}
          </div>
        </div>

        {/* ======================================
            04 — BRAND STATEMENT
        ====================================== */}

        <div className="mt-16 border-t border-[#E5E9E3] pt-10 text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#075B3B]">
            OPV AI Realty Tech Private Limited
          </p>

          <p className="mt-4 text-xl font-extrabold text-[#263C50] sm:text-2xl">
            Build Smarter. Automate Better. Grow Faster.
          </p>

          <p className="mt-3 text-xs text-[#647586]">
            AI-Powered Business Technology &amp; Growth Platform
          </p>
        </div>
      </div>
    </section>
  );
}
