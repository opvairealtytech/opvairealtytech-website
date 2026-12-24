import emailjs from "@emailjs/browser";
import { SITE_CONFIG } from "./site";

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";
export const CRM_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL ||
  "https://www.aarnainfradevelopers.in/api/hooks/web/opvairealtytech/e3f1aa24f34318b48751da7abea14a56f967be13d2168612";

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

export function isLeadDeliveryConfigured(): boolean {
  return Boolean(CRM_WEBHOOK_URL) || isEmailJsConfigured();
}

export async function submitContactEmail(
  payload: ContactEmailPayload
): Promise<void> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const phone = payload.phone.trim();
  const company = payload.company?.trim() || "Not provided";
  const message = payload.message.trim();

  const tasks: Promise<void>[] = [];

  if (CRM_WEBHOOK_URL) {
    tasks.push(
      fetch("/api/crm-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service: payload.service,
          ...(payload.project_type
            ? { project_type: payload.project_type }
            : {}),
          ...(payload.budget ? { budget: payload.budget } : {}),
          message,
          source: "opvairealtytech.com",
        }),
      }).then(async (response) => {
        if (!response.ok) {
          const data = (await response.json().catch(() => null)) as
            | { error?: string; detail?: string }
            | null;
          throw new Error(
            data?.detail ||
              data?.error ||
              `CRM webhook failed with status ${response.status}`
          );
        }
      })
    );
  }

  if (isEmailJsConfigured()) {
    tasks.push(
      emailjs
        .send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            name,
            email,
            from_name: name,
            from_email: email,
            phone,
            company,
            service: payload.service,
            ...(payload.project_type
              ? { project_type: payload.project_type }
              : {}),
            ...(payload.budget ? { budget: payload.budget } : {}),
            message,
            reply_to: email,
            subject: `New website enquiry from ${name}`,
            to_email: SITE_CONFIG.leadEmail,
            to_name: SITE_CONFIG.legalName,
          },
          {
            publicKey: EMAILJS_PUBLIC_KEY,
          }
        )
        .then(() => undefined)
    );
  }

  if (tasks.length === 0) {
    throw new Error("No lead delivery channel is configured.");
  }

  const results = await Promise.allSettled(tasks);
  for (const result of results) {
    if (result.status === "rejected") {
      console.warn("Lead delivery channel warning:", result.reason);
    }
  }

  const succeeded = results.some((result) => result.status === "fulfilled");
  if (!succeeded) {
    const firstFailure = results.find(
      (result): result is PromiseRejectedResult => result.status === "rejected"
    );
    throw firstFailure?.reason ?? new Error("Lead submission failed.");
  }
}
