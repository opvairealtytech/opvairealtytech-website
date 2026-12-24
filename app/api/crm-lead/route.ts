import { NextRequest, NextResponse } from "next/server";

const CRM_WEBHOOK_URL =
  process.env.CRM_WEBHOOK_URL ||
  "https://www.aarnainfradevelopers.in/api/hooks/web/opvairealtytech/0ac0fd255469c5c2d904f982412394f72c12674d6cd595fd";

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

    const crmResponse = await fetch(CRM_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone: body.phone?.trim() ?? "",
        company: body.company?.trim() || "Not provided",
        service,
        ...(body.project_type ? { project_type: body.project_type } : {}),
        ...(body.budget ? { budget: body.budget } : {}),
        message,
        source: body.source ?? "opvairealtytech.com",
      }),
    });

    if (!crmResponse.ok) {
      const errorText = await crmResponse.text().catch(() => "");
      return NextResponse.json(
        {
          error: "CRM webhook rejected the lead submission.",
          detail: errorText || crmResponse.statusText,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CRM lead webhook forwarding error:", error);
    return NextResponse.json(
      { error: "Unable to reach CRM lead webhook." },
      { status: 502 }
    );
  }
}
