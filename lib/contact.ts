import emailjs from "@emailjs/browser";
import { SITE_CONFIG } from "./site";

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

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
  if (
    fields.name.trim().length < 2 ||
    !fields.email.trim() ||
    !fields.phone.trim() ||
    !fields.service ||
    fields.message.trim().length < 10
  ) {
    return "Please complete all required fields and provide at least 10 characters in your project details.";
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
      to_email: SITE_CONFIG.email,
      to_name: SITE_CONFIG.legalName,
    },
    {
      publicKey: EMAILJS_PUBLIC_KEY,
    }
  );
}
