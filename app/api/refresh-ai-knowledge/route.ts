import { NextResponse } from "next/server";
import { refreshKnowledgeBase } from "@/lib/ai/dynamic-knowledge";

/**
 * API endpoint to refresh AI knowledge base
 * Call this after updating website content
 *
 * POST /api/refresh-ai-knowledge
 */
export async function POST() {
  try {
    // Refresh the knowledge base
    refreshKnowledgeBase();

    return NextResponse.json({
      success: true,
      message: "AI knowledge base refreshed successfully",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to refresh AI knowledge base:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to refresh AI knowledge base",
      },
      { status: 500 }
    );
  }
}
