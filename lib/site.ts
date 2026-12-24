export const SITE_CONFIG = {
  name: "OPV AI Realty Tech",
  legalName: "OPV AI Realty Tech Private Limited",
  cin: "U62090TS2026PTC224834",
  tagline: "Build Smarter • Automate Better • Grow Faster",
  url: "https://www.opvairealtytech.com",
  email: "info@opvairealtytech.com",
  leadEmail: "opvairealtytech@gmail.com",
  phoneDigits: "919963513939",
  phoneHref: "tel:+919963513939",
  phoneSchema: "+91-9963513939",
  displayPhone: "+91 99635 13939",
  landline: "040-4563-5052",
  displayPhones: "+91 99635 13939, 040-4563-5052",
  ogImage: "/images/opv-og-image.png",
  logoUrl: "https://www.opvairealtytech.com/images/logo2.png",
  calendlyUrl: "https://calendly.com/opvairealtytech/30min",
  consultationHours: "Mon – Sat, 9:00 AM – 9:00 PM IST",
  consultationSlotLabel: "30-Min Consultation",
  address:
    "#101, Road No: 10, Jaya Kesav Avenue, Kakatiya Hills, Madhapur, Hyderabad, Telangana, India",
  location: "Hyderabad, Telangana, India",
} as const;

export function getCalendlyEmbedUrl(): string {
  return `${SITE_CONFIG.calendlyUrl}?hide_event_type_details=1&hide_gdpr_banner=1&background_color=ffffff&text_color=263c50&primary_color=075b3b`;
}

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.phoneDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export function getMapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE_CONFIG.legalName}, ${SITE_CONFIG.address}`
  )}`;
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
