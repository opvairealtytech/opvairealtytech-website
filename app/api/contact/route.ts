import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/lib/site";

const GMAIL_USER =
  process.env.GMAIL_USER || process.env.SMTP_USER || SITE_CONFIG.leadEmail;
const GMAIL_APP_PASSWORD =
  process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || "";
const LEAD_TO_EMAIL =
  process.env.LEAD_TO_EMAIL || SITE_CONFIG.leadEmail;

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  project_type?: string;
  budget?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    if (!GMAIL_APP_PASSWORD) {
      return NextResponse.json(
        {
          error:
            "Gmail SMTP is not configured. Add GMAIL_APP_PASSWORD in environment variables.",
        },
        { status: 503 }
      );
    }

    const body: ContactPayload = await request.json();

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const company = body.company?.trim() || "Not provided";
    const service = body.service?.trim() ?? "";
    const projectType = body.project_type?.trim() ?? "";
    const budget = body.budget?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2 || !email || !service || message.length < 5) {
      return NextResponse.json(
        { error: "Please complete all required enquiry fields." },
        { status: 400 }
      );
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
      ["Name", name],
      ["Email", email],
      ["Phone", phone || "Not provided"],
      ["Company", company],
      ["Service", service],
      ...(projectType ? [["Enquiry Type", projectType]] : []),
      ...(budget ? [["Budget", budget]] : []),
    ];

    const textBody = [
      ...rows.map(([label, val]) => `${label}: ${val}`),
      "",
      "Message:",
      message,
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
          <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${SITE_CONFIG.name} Website" <${GMAIL_USER}>`,
      to: LEAD_TO_EMAIL,
      replyTo: email,
      subject: `New website enquiry from ${name} (${service})`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.warn("Direct Gmail send warning:", error);
    return NextResponse.json(
      { error: "Unable to send email enquiry." },
      { status: 502 }
    );
  }
}
