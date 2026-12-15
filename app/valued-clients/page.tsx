import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";
import ValuedClientsSection from "../components/home/ValuedClientsSection";

export const metadata: Metadata = {
  title: "Our Valued Clients | OPV AI Realty Tech",
  description: "Meet the businesses and organizations who trust OPV AI Realty Tech for their technology solutions, digital transformation and business growth initiatives.",
  openGraph: {
    title: "Our Valued Clients | OPV AI Realty Tech",
    description: "Meet the businesses and organizations who trust OPV AI Realty Tech for their technology solutions, digital transformation and business growth initiatives.",
    url: `${SITE_CONFIG.url}/valued-clients`,
  },
};

export default function ValuedClientsPage() {
  return (
    <main>
      <ValuedClientsSection />
    </main>
  );
}
