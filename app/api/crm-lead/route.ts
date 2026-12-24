import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site";

const CRM_WEBHOOK_URL =
  process.env.CRM_WEBHOOK_URL ||
  "https://www.aarnainfradevelopers.in/api/hooks/web/opvairealtytech/e3f1aa24f34318b48751da7abea14a56f967be13d2168612";

const GMAIL_USER =
  process.env.GMAIL_USER || process.env.SMTP_USER || SITE_CONFIG.leadEmail;
const GMAIL_APP_PASSWORD =
  process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || "";
const LEAD_TO_EMAIL =
  process.env.LEAD_TO_EMAIL || SITE_CONFIG.leadEmail;

interface LeadPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  project_type?: string;
  budget?: string;
  message?: string;
  source?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function forwardToCrm(payload: {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  project_type?: string;
  budget?: string;
  message: string;
  source: string;
}): Promise<void> {
  const crmResponse = await fetch(CRM_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!crmResponse.ok) {
    const errorText = await crmResponse.text().catch(() => "");
    throw new Error(errorText || crmResponse.statusText || `HTTP ${crmResponse.status}`);
  }
}

async function sendDirectGmail(payload: {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  project_type?: string;
  budget?: string;
  message: string;
  source: string;
}): Promise<void> {
  if (!GMAIL_APP_PASSWORD) {
    throw new Error("GMAIL_APP_PASSWORD is not configured.");
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });

  const rows = [
    ["Name", payload.name],
    ["Email", payload.email],
    ["Phone", payload.phone || "Not provided"],
    ["Company", payload.company],
    ["Service", payload.service],
    ...(payload.project_type ? [["Enquiry Type", payload.project_type]] : []),
    ...(payload.budget ? [["Budget", payload.budget]] : []),
    ["Source", payload.source],
  ];

  const textBody = [
    ...rows.map(([label, val]) => `${label}: ${val}`),
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #263C50; max-width: 600px;">
      <h2 style="color: #075B3B; margin-bottom: 12px;">New Website Enquiry</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        ${rows
          .map(
            ([label, val]) => `
          <tr>
            <td style="padding: 8px 10px; border: 1px solid #E5E9E3; font-weight: bold; width: 140px; background: #F8F6F0;">${escapeHtml(label)}</td>
            <td style="padding: 8px 10px; border: 1px solid #E5E9E3;">${escapeHtml(val)}</td>
          </tr>`
          )
          .join("")}
      </table>
      <div style="padding: 12px; border: 1px solid #E5E9E3; background: #F8F6F0; border-radius: 8px;">
        <strong>Message:</strong><br/>
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"${SITE_CONFIG.name} Website" <${GMAIL_USER}>`,
    to: LEAD_TO_EMAIL,
    replyTo: payload.email,
    subject: `New website enquiry from ${payload.name} (${payload.service})`,
    text: textBody,
    html: htmlBody,
  });
}

export async function POST(request: NextRequest) {
  try {
    const body: LeadPayload = await request.json();

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2 || !email || !service || message.length < 5) {
      return NextResponse.json(
        { error: "Invalid enquiry payload." },
        { status: 400 }
      );
    }

    const lead = {
      name,
      email,
      phone: body.phone?.trim() ?? "",
      company: body.company?.trim() || "Not provided",
      service,
      ...(body.project_type ? { project_type: body.project_type } : {}),
      ...(body.budget ? { budget: body.budget } : {}),
      message,
      source: body.source ?? "opvairealtytech.com",
    };

    const [crmResult, emailResult] = await Promise.allSettled([
      forwardToCrm(lead),
      sendDirectGmail(lead),
    ]);

    const crmOk = crmResult.status === "fulfilled";
    const emailOk = emailResult.status === "fulfilled";

    if (!crmOk) {
      console.warn("CRM webhook forwarding error:", crmResult.reason);
    }
    if (!emailOk) {
      console.warn("Direct Gmail delivery error:", emailResult.reason);
    }

    if (!crmOk && !emailOk) {
      const detail =
        crmResult.status === "rejected" && crmResult.reason instanceof Error
          ? crmResult.reason.message
          : "Unable to deliver enquiry to CRM or email.";
      return NextResponse.json(
        {
          error: "Enquiry delivery failed on both CRM and email channels.",
          detail,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      crm: crmOk,
      email: emailOk,
    });
  } catch (error) {
    console.warn("Lead API error:", error);
    return NextResponse.json(
      { error: "Unable to process lead submission." },
      { status: 502 }
    );
  }
}
