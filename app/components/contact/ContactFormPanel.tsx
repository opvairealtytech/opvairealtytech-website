"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, CheckCircle2, Send, ShieldCheck, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import {
  CONTACT_SERVICES,
  isEmailJsConfigured,
  submitContactEmail,
  validateContactInput,
} from "@/lib/contact";

type ContactFormPanelProps = {
  idPrefix?: string;
  compact?: boolean;
  onClose?: () => void;
  onSubmitted?: () => void;
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

type ContactForm = typeof initialForm;

const inputClass =
  "w-full rounded-xl border border-[#E5E9E3] bg-white " +
  "px-4 py-3.5 text-sm text-[#263C50] outline-none " +
  "transition placeholder:text-[#84919C] " +
  "focus:border-[#075B3B] focus:ring-2 " +
  "focus:ring-[#075B3B]/10";

const labelClass = "mb-2 block text-sm font-bold text-[#263C50]";

export default function ContactFormPanel({
  idPrefix = "contact",
  compact = false,
  onClose,
  onSubmitted,
}: ContactFormPanelProps = {}) {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const fieldInputClass = compact
    ? inputClass
        .replace("px-4 py-3.5", "px-3.5 py-2")
        .replace("text-sm", "text-[13px]")
        .concat(" placeholder:text-[13px]")
    : inputClass;

  const fieldLabelClass = compact
    ? "mb-1 block text-[11px] font-bold text-[#263C50]"
    : labelClass;

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    setError("");

    if (!isEmailJsConfigured()) {
      setError(
        "Email service is not configured. Please book a call via Calendly or contact us through WhatsApp or phone."
      );
      return;
    }

    const validationError = validateContactInput(form);

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      await submitContactEmail({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company,
        service: form.service,
        message: form.message.trim(),
      });

      setSubmitted(true);
      setForm(initialForm);
      onSubmitted?.();
    } catch (err) {
      console.error("EmailJS submission error:", err);

      setError(
        "We could not send your enquiry. Please try again or contact us through WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      id={idPrefix === "contact" ? "contact-form" : `${idPrefix}-form`}
      className={
        compact
          ? "flex h-full max-h-full flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] shadow-sm"
          : "scroll-mt-28 rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-6 shadow-sm sm:p-9 lg:p-10"
      }
    >
      <div
        className={
          compact
            ? "shrink-0 border-b border-[#E5E9E3] bg-[#F8F6F0] px-4 pb-2.5 pt-3 sm:px-5 sm:pt-4"
            : "mb-8"
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#075B3B]">
              {compact ? "Business Enquiry" : "Project Enquiry"}
            </p>

            <h2
              className={`font-extrabold ${
                compact ? "mt-1 text-lg" : "mt-3 text-2xl sm:text-3xl"
              }`}
            >
              {compact ? "Tell Us About Your Requirements" : "Tell Us About Your Project"}
            </h2>

            {compact && (
              <p className="mt-1 text-[11px] leading-4 text-[#526577]">
                Complete the form below and share your business or technology
                requirements.
              </p>
            )}
          </div>

          {onClose && (
            <button
              suppressHydrationWarning
              type="button"
              onClick={onClose}
              aria-label={compact ? "Close business enquiry form" : "Close project enquiry popup"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E5E9E3] bg-white text-[#526577] transition hover:border-[#075B3B]/30 hover:bg-[#F0F6F1] hover:text-[#075B3B]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!compact && (
          <>
            <p className="mt-4 text-sm leading-7 text-[#526577]">
              Complete the form below and share your business or technology
              requirements.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#075B3B]/10 bg-[#F0F6F1] p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#075B3B]" />

              <p className="text-xs leading-6 text-[#526577]">
                Your enquiry is processed using EmailJS. Please avoid including
                passwords or sensitive financial information.
              </p>
            </div>
          </>
        )}
      </div>

      <div
        className={
          compact
            ? "flex-1 overflow-y-auto overscroll-contain px-4 pb-4 pt-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:px-5 sm:pb-4 sm:pt-3"
            : ""
        }
      >
        {compact && !submitted && (
          <div className="mb-3 flex items-center gap-2.5 rounded-xl border border-[#075B3B]/10 bg-[#F0F6F1] px-3 py-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#075B3B]" />

            <p className="text-[10px] leading-4 text-[#526577]">
              Processed via EmailJS. Please avoid including passwords or
              sensitive financial information.
            </p>
          </div>
        )}

      {submitted ? (
        <div
          role="status"
          className="rounded-2xl border border-[#075B3B]/20 bg-white p-8 text-center"
        >
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#075B3B]" />

          <h3 className={`mt-5 font-extrabold ${compact ? "text-xl" : "text-2xl"}`}>
            Enquiry Sent Successfully!
          </h3>

          <p className={`mt-4 text-[#526577] ${compact ? "text-sm leading-6" : "leading-8"}`}>
            Thank you for contacting OPV AI Realty Tech. Your enquiry has been
            submitted.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#075B3B]/20 bg-[#F8F6F0] px-5 py-3 text-sm font-bold text-[#075B3B] transition hover:border-[#075B3B] hover:bg-[#F0F6F1]"
            >
              <Calendar className="h-4 w-4" />
              Schedule on Calendly
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              suppressHydrationWarning
              type="button"
              onClick={() => {
                setSubmitted(false);
                setError("");
              }}
              className="rounded-xl bg-[#075B3B] px-6 py-3 text-sm font-bold text-white hover:bg-[#06472F]"
            >
              Submit Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={compact ? "space-y-2.5" : "space-y-6"}>
          {/* NAME & EMAIL */}
          <div className={`grid ${compact ? "gap-2" : "gap-5"} sm:grid-cols-2`}>
            <div>
              <label htmlFor={`${idPrefix}-name`} className={fieldLabelClass}>
                Full Name *
              </label>

              <input
                suppressHydrationWarning
                id={`${idPrefix}-name`}
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={fieldInputClass}
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-email`} className={fieldLabelClass}>
                Email Address *
              </label>

              <input
                suppressHydrationWarning
                id={`${idPrefix}-email`}
                type="email"
                required
                maxLength={150}
                autoComplete="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className={fieldInputClass}
              />
            </div>
          </div>

          {/* PHONE & COMPANY */}
          <div className={`grid ${compact ? "gap-2" : "gap-5"} sm:grid-cols-2`}>
            <div>
              <label htmlFor={`${idPrefix}-phone`} className={fieldLabelClass}>
                Phone Number *
              </label>

              <input
                suppressHydrationWarning
                id={`${idPrefix}-phone`}
                type="tel"
                required
                maxLength={25}
                autoComplete="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className={fieldInputClass}
              />
            </div>

            <div>
              <label htmlFor={`${idPrefix}-company`} className={fieldLabelClass}>
                Company Name
              </label>

              <input
                suppressHydrationWarning
                id={`${idPrefix}-company`}
                type="text"
                maxLength={150}
                autoComplete="organization"
                value={form.company}
                onChange={(event) => updateField("company", event.target.value)}
                className={fieldInputClass}
              />
            </div>
          </div>

          {/* SERVICE */}
          <div>
            <label htmlFor={`${idPrefix}-service`} className={fieldLabelClass}>
              Interested Service *
            </label>

            <select
              suppressHydrationWarning
              id={`${idPrefix}-service`}
              required
              value={form.service}
              onChange={(event) => updateField("service", event.target.value)}
              className={`${fieldInputClass} ${compact ? "text-[13px]!" : ""}`}
            >
              {CONTACT_SERVICES.map((service) => (
                <option
                  key={service}
                  value={service}
                  className={compact ? "text-[13px]" : ""}
                >
                  {service}
                </option>
              ))}
            </select>
          </div>

          {/* MESSAGE */}
          <div>
            <label htmlFor={`${idPrefix}-message`} className={fieldLabelClass}>
              {compact ? "Business Requirements *" : "Project Requirements *"}
            </label>

            <textarea
              suppressHydrationWarning
              id={`${idPrefix}-message`}
              required
              minLength={10}
              maxLength={5000}
              rows={compact ? 3 : 6}
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              className={`${fieldInputClass} ${compact ? "resize-none" : "resize-y"}`}
            />
          </div>

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className={
                compact
                  ? "rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
                  : "rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
              }
            >
              {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            suppressHydrationWarning
            type="submit"
            disabled={loading}
            className={`flex w-full items-center justify-center gap-3 rounded-xl bg-[#075B3B] px-7 font-bold text-white transition hover:bg-[#06472F] disabled:cursor-not-allowed disabled:opacity-60 ${
              compact ? "py-2.5 text-xs" : "py-4 text-sm"
            }`}
          >
            {loading ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                />
                Sending Your Enquiry...
              </>
            ) : (
              <>
                {compact ? "Send Business Enquiry" : "Send Project Enquiry"}
                <Send className="h-4 w-4" />
              </>
            )}
          </button>

          <div className="flex flex-col gap-2">
            <p className={`text-center text-[#647586] ${compact ? "text-[10px] leading-4" : "text-xs leading-6"}`}>
              By submitting this form, you agree to be contacted by OPV AI Realty
              Tech regarding your enquiry. See our{" "}
              <Link
                href="/privacy-policy"
                onClick={onClose}
                className="font-semibold text-[#075B3B] hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </form>
      )}
      </div>
    </div>
  );
}
