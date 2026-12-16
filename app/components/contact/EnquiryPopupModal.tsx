"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ContactFormPanel from "./ContactFormPanel";

const POPUP_INTERVAL_MS = 20_000;

type EnquiryPopupModalProps = {
  isAssistantOpen: boolean;
};

export default function EnquiryPopupModal({
  isAssistantOpen,
}: EnquiryPopupModalProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (
      isOpen ||
      hasSubmitted ||
      isAssistantOpen ||
      pathname === "/contact"
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      const activeTag = document.activeElement?.tagName;
      const isTyping =
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT";

      if (isTyping) {
        setRetryTick((count) => count + 1);
        return;
      }

      setIsOpen(true);
    }, POPUP_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [isOpen, hasSubmitted, isAssistantOpen, pathname, retryTick]);

  const closePopup = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  if (!isOpen || pathname === "/contact") return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Quick Project Enquiry"
      className="pointer-events-none fixed inset-0 z-[10000] flex items-end justify-end p-3 pb-[72px] sm:p-5 sm:pb-[80px]"
    >
      <div className="pointer-events-auto max-h-[calc(100vh-6.5rem)] w-[min(calc(100vw-2rem),400px)] overflow-y-auto rounded-3xl border border-[#E5E9E3] shadow-[0_24px_70px_rgba(38,60,80,0.18)]">
        <ContactFormPanel
          idPrefix="popup-contact"
          compact
          onClose={closePopup}
          onSubmitted={() => {
            setHasSubmitted(true);
            setIsOpen(false);
          }}
        />
      </div>
    </div>
  );
}
