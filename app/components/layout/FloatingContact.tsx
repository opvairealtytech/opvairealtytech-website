"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG, getWhatsAppUrl } from "@/lib/site";
import EnquiryPopupModal from "../contact/EnquiryPopupModal";
import AiAssistantWidget from "./AiAssistantWidget";
import FestiveFaviconSync from "./FestiveFaviconSync";

export default function FloatingContact() {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const whatsappUrl = getWhatsAppUrl(
    "Hello OPV Team, I am interested in your services. Please share more details."
  );

  return (
    <>
      <FestiveFaviconSync />
      <EnquiryPopupModal isAssistantOpen={isAssistantOpen} />

      {/* BOTTOM LEFT: WHATSAPP & CALL BUTTONS */}
      <div className="fixed bottom-5 left-4 z-[9998] flex flex-col items-start gap-3 sm:bottom-6 sm:left-6">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-[#1DA851] sm:h-[46px] sm:w-[46px]"
        >
          <FaWhatsapp size={21} />
        </a>

        <a
          href={SITE_CONFIG.phoneHref}
          aria-label="Call OPV"
          className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-emerald-500 text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:scale-110 hover:bg-emerald-400 sm:h-[46px] sm:w-[46px]"
        >
          <Phone size={18} fill="currentColor" />
        </a>
      </div>

      {/* BOTTOM RIGHT: AI ASSISTANT */}
      <div className="fixed bottom-5 right-4 z-[9999] flex flex-col items-end sm:bottom-6 sm:right-6">
        <AiAssistantWidget onOpenChange={setIsAssistantOpen} />
      </div>
    </>
  );
}
