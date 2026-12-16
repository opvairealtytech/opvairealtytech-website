"use client";

import { useEffect, useState } from "react";
import ContactFormPanel from "./ContactFormPanel";

const POPUP_INTERVAL_MS = 30_000;

type EnquiryPopupModalProps = {
  isAssistantOpen: boolean;
};

export default function EnquiryPopupModal({
  isAssistantOpen,
}: EnquiryPopupModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (isOpen || hasSubmitted) return;

    const timer = window.setTimeout(() => {
      const activeTag = document.activeElement?.tagName;
      const isTyping =
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT";

      if (isAssistantOpen || isTyping) {
        setRetryTick((tick) => tick + 1);
        return;
      }

      setIsOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, hasSubmitted, isAssistantOpen, retryTick]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Business Enquiry Form"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          setIsOpen(false);
        }
      }}
      className="fixed inset-0 z-[10000] flex items-end justify-end bg-[#263C50]/25 p-3 pb-20 backdrop-blur-xs sm:p-5 sm:pb-24"
    >
      <div className="min-h-[500px] max-h-[80vh] w-[min(calc(100vw-2rem),410px)] overflow-hidden rounded-3xl shadow-[0_24px_70px_rgba(38,60,80,0.22)]">
        <ContactFormPanel
          idPrefix="popup-contact"
          compact
          onClose={() => setIsOpen(false)}
          onSubmitted={() => setHasSubmitted(true)}
        />
      </div>
    </div>
  );
}
