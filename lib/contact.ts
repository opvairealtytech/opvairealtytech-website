import emailjs from "@emailjs/browser";
import { SITE_CONFIG } from "./site";

const EMAILJS_SERVICE_ID =
  (process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "").trim();
const EMAILJS_TEMPLATE_ID =
  (process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "").trim();
const EMAILJS_PUBLIC_KEY =
  (process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "").trim();

export const CONTACT_SERVICES = [
  "AI & Intelligent Automation",
  "CRM, ERP & Business Systems",
  "Cybersecurity & IT Infrastructure",
  "Data, Analytics & Business Intelligence",
  "Digital Marketing & Revenue Growth",
  "OPV Connect — CPaaS",
  "Personal & Corporate Brand Strategy",
  "Real Estate Technology",
  "SaaS, Cloud & DevOps",
  "Software & Product Engineering",
  "Web & Mobile Development",
  "Other Business Requirements",
] as const;

export function validateContactInput(fields: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}): string | null {
  const missingFields: string[] = [];

  if (fields.name.trim().length < 2) {
    missingFields.push("name (minimum 2 characters)");
  }
  if (!fields.email.trim()) {
    missingFields.push("email address");
  }
  if (!fields.service) {
    missingFields.push("service selection");
  }
  if (fields.message.trim().length < 5) {
    missingFields.push("message (minimum 5 characters)");
  }

  if (missingFields.length > 0) {
    return `Please complete: ${missingFields.join(", ")}.`;
  }

  return null;
}

interface ContactEmailPayload {
  name: string;
  email: string;
  phone: string;
  company?: string;
  service: string;
  message: string;
  project_type?: string;
  budget?: string;
}

export function isEmailJsConfigured(): boolean {
  return Boolean(
    EMAILJS_SERVICE_ID &&
      EMAILJS_TEMPLATE_ID &&
      EMAILJS_PUBLIC_KEY
  );
}

export async function submitContactEmail(
  payload: ContactEmailPayload
): Promise<void> {
  const name = payload.name.trim();
  const email = payload.email.trim();

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        name,
        email,
        from_name: name,
        from_email: email,
        phone: payload.phone.trim(),
        company: payload.company?.trim() || "Not provided",
        service: payload.service,
        ...(payload.project_type
          ? { project_type: payload.project_type }
          : {}),
        ...(payload.budget ? { budget: payload.budget } : {}),
        message: payload.message.trim(),
        reply_to: email,
        subject: `New website enquiry from ${name}`,
        to_email: SITE_CONFIG.leadEmail,
        to_name: SITE_CONFIG.legalName,
      },
      {
        publicKey: EMAILJS_PUBLIC_KEY,
      }
    );
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    const status =
      typeof error === "object" && error !== null && "status" in error
        ? String((error as { status: unknown }).status)
        : "unknown";
    const text =
      typeof error === "object" && error !== null && "text" in error
        ? String((error as { text: unknown }).text)
        : "EmailJS request failed";
    throw new Error(`EmailJS failed (${status}): ${text}`);
  }
}
