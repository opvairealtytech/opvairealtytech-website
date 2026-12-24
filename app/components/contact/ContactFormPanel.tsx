"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, CheckCircle2, Send, X } from "lucide-react";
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
        .replace("px-4 py-3.5", "px-2.5 py-2")
        .replace("text-sm", "text-[11px]")
        .concat(" placeholder:text-[11px]")
    : inputClass;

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
        "Email service is not configured. Please BOOK A CALL via Calendly or contact us through WhatsApp or phone."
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
      const detail =
        err instanceof Error ? err.message : "EmailJS request failed";
      console.warn("EmailJS submission warning:", detail);

      setError(
        `We could not send your enquiry (${detail}). Please try again or contact us through WhatsApp.`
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
          ? "flex flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] shadow-sm"
          : "scroll-mt-28 flex flex-col rounded-3xl border border-[#E5E9E3] bg-[#F8F6F0] p-4 shadow-sm sm:p-5"
      }
    >
      <div
        className={
          compact
            ? "shrink-0 border-b border-[#E5E9E3] bg-[#F8F6F0] px-3 pb-1.5 pt-2 sm:px-4"
            : "mb-5"
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[8px] font-bold uppercase tracking-wider text-[#075B3B]">
              {compact ? "Business Enquiry" : "Project Enquiry"}
            </p>

            <h2
              className={`font-extrabold leading-tight ${
                compact ? "mt-0.5 text-[14px]" : "mt-3 text-2xl sm:text-3xl"
              }`}
            >
              {compact ? "Tell Us About Your Requirements" : "Tell Us About Your Project"}
            </h2>

            {compact && (
              <p className="mt-0.5 text-[9px] leading-tight text-[#526577]">
                Complete the form below
              </p>
            )}
          </div>

          {onClose && (
            <button
              suppressHydrationWarning
              type="button"
              onClick={onClose}
              aria-label={compact ? "Close business enquiry form" : "Close project enquiry popup"}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#E5E9E3] bg-white text-[#526577] transition hover:border-[#075B3B]/30 hover:bg-[#F0F6F1] hover:text-[#075B3B]"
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
          </>
        )}
      </div>

      <div
        className={
          compact
            ? "flex-1 overflow-hidden px-3 pb-2 pt-1.5 sm:px-4"
            : "flex-1 overflow-hidden"
        }
      >
      {submitted ? (
        <div
          role="status"
          className="rounded-2xl border border-[#075B3B]/20 bg-white p-4 sm:p-5 text-center"
        >
          <CheckCircle2 className="mx-auto h-11 w-11 text-[#075B3B]" />

          <h3 className={`mt-5 font-extrabold ${compact ? "text-xl" : "text-2xl"}`}>
            Enquiry Sent Successfully!
          </h3>

          <p className={`mt-4 text-[#526577] ${compact ? "text-sm leading-6" : "leading-8"}`}>
            Thank you for contacting OPV AI Realty Tech. Your enquiry has been
            submitted.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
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
        <form onSubmit={handleSubmit} className={compact ? "space-y-1.5" : "space-y-6"}>
          {/* NAME & EMAIL */}
          <div className={`grid ${compact ? "gap-1.5" : "gap-5"} grid-cols-1 sm:grid-cols-2`}>
            <div>
              <input
                suppressHydrationWarning
                id={`${idPrefix}-name`}
                type="text"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="Enter Full Name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={fieldInputClass}
              />
            </div>

            <div>
              <input
                suppressHydrationWarning
                id={`${idPrefix}-email`}
                type="email"
                required
                maxLength={150}
                autoComplete="email"
                placeholder="Email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className={fieldInputClass}
              />
            </div>
          </div>

          {/* PHONE & COMPANY */}
          <div className={`grid ${compact ? "gap-1.5" : "gap-5"} grid-cols-1 sm:grid-cols-2`}>
            <div>
              <input
                suppressHydrationWarning
                id={`${idPrefix}-phone`}
                type="tel"
                maxLength={25}
                autoComplete="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className={fieldInputClass}
              />
            </div>

            <div>
              <input
                suppressHydrationWarning
                id={`${idPrefix}-company`}
                type="text"
                maxLength={150}
                autoComplete="organization"
                placeholder="Company Name"
                value={form.company}
                onChange={(event) => updateField("company", event.target.value)}
                className={fieldInputClass}
              />
            </div>
          </div>

          {/* SERVICE */}
          <div>
            <select
              suppressHydrationWarning
              id={`${idPrefix}-service`}
              required
              value={form.service}
              onChange={(event) => updateField("service", event.target.value)}
              className={`${fieldInputClass} ${compact ? "text-[11px]!" : ""} ${!form.service ? 'text-[#84919C]' : ''}`}
            >
              <option value="" disabled className={compact ? "text-[11px]" : ""}>
                Select Interested Service *
              </option>
              {CONTACT_SERVICES.map((service) => (
                <option
                  key={service}
                  value={service}
                  className={compact ? "text-[11px] text-[#263C50]" : "text-[#263C50]"}
                >
                  {service}
                </option>
              ))}
            </select>
          </div>

          {/* MESSAGE */}
          <div>
            <textarea
              suppressHydrationWarning
              id={`${idPrefix}-message`}
              required
              minLength={5}
              maxLength={5000}
              rows={compact ? 2 : 6}
              placeholder={compact ? "Business Requirements *" : "Project Requirements *"}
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
                  ? "rounded-xl border border-red-200 bg-red-50 p-1.5 text-[9px] leading-tight text-red-700"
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
            className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#075B3B] px-4 font-bold text-white transition hover:bg-[#06472F] disabled:cursor-not-allowed disabled:opacity-60 ${
              compact ? "py-1.5 text-[10px]" : "py-4 text-sm"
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

          <div className="flex flex-col">
            <p className={`text-center text-[#647586] ${compact ? "text-[8px] leading-tight" : "text-xs leading-6"}`}>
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
