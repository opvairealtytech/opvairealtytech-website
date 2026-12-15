import { NextRequest, NextResponse } from "next/server";
import { getChatResponse } from "@/lib/ai/gemini-client";

interface ChatRequest {
  message: string;
  conversationHistory?: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();

    const { message, conversationHistory = [] } = body;

    // Validate input
    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return NextResponse.json(
        { error: "Message is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    // Get AI response
    const aiResponse = await getChatResponse(message, conversationHistory);

    // Return response
    return NextResponse.json({
      response: aiResponse.response,
    });

  } catch (error) {
    console.error("AI Chat API Error:", error);

    // Return user-friendly error
    return NextResponse.json(
      {
        error: "Failed to process your message. Please try again or contact us directly.",
        response: "I apologize, but I'm experiencing technical difficulties. Please contact us at +91 99635 13939 or email info@opvairealtytech.com for immediate assistance.",
      },
      { status: 500 }
    );
  }
}
