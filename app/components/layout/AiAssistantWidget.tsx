"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  Loader2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import ChatMarkdownMessage from "./ChatMarkdownMessage";
import { useIsFestiveActive } from "@/lib/festive";

type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  text: string;
  timestamp: Date;
};

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hello! 👋 I'm the OPV AI Assistant. I can help you with information available on our website (opvairealtytech.com) including our services, products, industries, and contact details. What would you like to know?",
  timestamp: new Date(),
};

// Quick suggestion buttons for common questions
const SUGGESTIONS = [
  "What services are on your website?",
  "What products are listed?",
  "Which industries do you serve?",
  "How can I contact you?",
  "Tell me about AI services",
  "What is OPV Connect?",
];

type AiAssistantWidgetProps = {
  onOpenChange?: (open: boolean) => void;
};

export default function AiAssistantWidget({
  onOpenChange,
}: AiAssistantWidgetProps = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const isFestive = useIsFestiveActive();
  const assistantIconSrc = isFestive ? "/icon.png" : "/icon-classic.png";
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [showSuggestions, setShowSuggestions] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const setOpenState = (next: boolean) => {
    setIsOpen(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        onOpenChange?.(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onOpenChange]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const sendMessage = async (rawPrompt: string) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || isLoading) return;

    // Hide suggestions after first user message
    setShowSuggestions(false);

    const userMessage: ChatMessage = {
      id: `user-${crypto.randomUUID()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date(),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          conversationHistory: messages.map((m) => ({
            role: m.role,
            content: m.text,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      if (data.response) {
        const aiMessage: ChatMessage = {
          id: `assistant-${crypto.randomUUID()}`,
          role: "assistant",
          text: data.response,
          timestamp: new Date(),
        };
        setMessages((previous) => [...previous, aiMessage]);
      }
    } catch (error) {
      console.error("Chat error:", error);

      setMessages((previous) => [
        ...previous,
        {
          id: `error-${crypto.randomUUID()}`,
          role: "assistant",
          text: "I apologize, but I'm experiencing technical difficulties. Please contact us directly at +91 99635 13939 or email info@opvairealtytech.com for immediate assistance.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setShowSuggestions(true);
    inputRef.current?.focus();
  };

  // Check if we should show suggestions (only on initial state)
  const shouldShowSuggestions = showSuggestions && messages.length === 1 && messages[0].id === "welcome";

  return (
    <div className="flex flex-col items-end">
      {isOpen && (
        <section
          id="opv-ai-assistant-panel"
          aria-label="OPV AI Assistant"
          className={`mb-3 flex flex-col overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white shadow-[0_24px_70px_rgba(38,60,80,0.22)] transition-all duration-200 ${
            isExpanded
              ? "h-[min(78vh,640px)] w-[min(calc(100vw-2rem),540px)]"
              : "h-[min(66vh,500px)] w-[min(calc(100vw-2rem),410px)]"
          }`}
        >
          {/* PANEL HEADER */}
          <div className="flex items-center justify-between gap-3 bg-[#075B3B] px-4 py-3.5 text-white">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 overflow-hidden">
                <Image
                  src={assistantIconSrc}
                  alt="OPV AI Assistant"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-[13px] font-semibold leading-tight">
                  OPV AI Assistant
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 truncate text-[13px] font-normal text-white/85">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#25D366]" />
                  AI-Powered Assistant
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setIsExpanded((current) => !current)}
                aria-label={isExpanded ? "Compact chat view" : "Expand chat view"}
                className="hidden h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white sm:flex"
              >
                {isExpanded ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={handleReset}
                aria-label="Start new conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setOpenState(false)}
                aria-label="Close AI Assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* CHAT MESSAGES */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F8F6F0]/75 p-4 sm:p-5">
            {/* Suggestions - shown only on initial load */}
            {shouldShowSuggestions && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#647586]">Quick Questions:</p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      suppressHydrationWarning
                      type="button"
                      onClick={() => sendMessage(suggestion)}
                      aria-label={`Ask: ${suggestion}`}
                      className="rounded-full border border-[#E5E9E3] bg-white px-3 py-1.5 text-xs font-medium text-[#263C50] transition hover:border-[#075B3B] hover:bg-[#075B3B] hover:text-white"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message) =>
              message.role === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <div className="max-w-[84%] rounded-2xl rounded-br-sm bg-[#075B3B] px-4 py-3 text-[13px] font-normal leading-6 text-white shadow-sm">
                    {message.text}
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex justify-start">
                  <div className="max-w-[84%] rounded-2xl rounded-tl-sm border border-[#E5E9E3] bg-white px-4 py-3 shadow-sm">
                    <ChatMarkdownMessage content={message.text} />
                  </div>
                </div>
              )
            )}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-[#075B3B] px-3">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">OPV AI is thinking...</span>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* PROMPT INPUT */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#E5E9E3] bg-white p-3 sm:px-4"
          >
            <input
              ref={inputRef}
              suppressHydrationWarning
              type="text"
              maxLength={300}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about our website content..."
              aria-label="Ask OPV AI Assistant about our website content"
              className="min-w-0 flex-1 rounded-xl border border-[#E5E9E3] bg-[#F8F6F0] px-3.5 py-2.5 text-[13px] font-normal text-[#263C50] outline-none transition placeholder:text-[#647586] focus:border-[#075B3B] focus:bg-white"
              disabled={isLoading}
            />
            <button
              suppressHydrationWarning
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#075B3B] text-white transition hover:bg-[#06472F] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {isLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </button>
          </form>
        </section>
      )}

      {/* AI LAUNCHER BUTTON */}
      <button
        suppressHydrationWarning
        type="button"
        onClick={() => setOpenState(!isOpen)}
        aria-label={isOpen ? "Close OPV AI Assistant" : "Open OPV AI Assistant"}
        aria-expanded={isOpen}
        aria-controls="opv-ai-assistant-panel"
        className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full bg-gradient-to-br from-[#075B3B] to-[#0A744C] text-white shadow-xl ring-1 ring-[#C6A052]/60 transition-all duration-300 hover:scale-105 hover:from-[#06472F] hover:to-[#075B3B] hover:shadow-[0_0_16px_rgba(7,91,59,0.4)] sm:h-[46px] sm:w-[46px]"
      >
        {isOpen ? (
          <X className="h-[18px] w-[18px]" />
        ) : (
          <>
            <Image
              src={assistantIconSrc}
              alt="OPV AI Assistant"
              width={32}
              height={32}
              className="h-[28px] w-[28px] rounded-full object-contain sm:h-[32px] sm:w-[32px]"
            />
            <span className="sr-only">AI Assistant</span>
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 rounded-full bg-[#C6A052] px-1.5 py-px text-[9px] font-extrabold leading-tight tracking-wider text-[#263C50] shadow-sm"
            >
              AI
            </span>
            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-[#075B3B] opacity-75 animate-ping"></span>
          </>
        )}
      </button>
    </div>
  );
}
