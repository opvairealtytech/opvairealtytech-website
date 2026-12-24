"use client";

import { useEffect } from "react";
import { useIsFestiveActive } from "@/lib/festive";

export default function FestiveFaviconSync() {
  const isFestive = useIsFestiveActive();

  useEffect(() => {
    if (isFestive) return;

    const iconLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="icon"], link[rel="shortcut icon"]'
    );
    iconLinks.forEach((link) => {
      if (link.type === "image/png" || link.href.includes("icon.png")) {
        link.href = "/icon-classic.png";
      } else {
        link.href = "/favicon-classic.ico";
      }
    });

    const appleLinks = document.querySelectorAll<HTMLLinkElement>(
      'link[rel="apple-touch-icon"]'
    );
    appleLinks.forEach((link) => {
      link.href = "/apple-icon-classic.png";
    });
  }, [isFestive]);

  return null;
}
