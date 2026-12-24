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

export function isLeadDeliveryConfigured(): boolean {
  return true;
}

export async function submitContactEmail(
  payload: ContactEmailPayload
): Promise<void> {
  const response = await fetch("/api/crm-lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      company: payload.company?.trim() || "Not provided",
      service: payload.service,
      ...(payload.project_type
        ? { project_type: payload.project_type }
        : {}),
      ...(payload.budget ? { budget: payload.budget } : {}),
      message: payload.message.trim(),
      source: "opvairealtytech.com",
    }),
  });

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as
      | { error?: string; detail?: string }
      | null;
    throw new Error(
      data?.detail ||
        data?.error ||
        `Lead submission failed with status ${response.status}`
    );
  }
}
