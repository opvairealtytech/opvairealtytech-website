export interface ClientPartner {
  id: number;
  name: string;
  logo: string;
  industry: string;
  location: string;
  profile: string;
  services: string[];
  projectPreview: string;
  website?: string;
  featured: boolean;
}

export const CLIENT_PARTNERS: readonly ClientPartner[] = [
  {
    id: 1,
    name: "Aarna Infra Developers",
    logo: "/clients/aarna-infra-developers.png",
    industry: "Real Estate Development",
    location: "Hyderabad, India",
    profile:
      "Aarna Infra Developers is a trusted real estate company specializing in residential plots, villas, and farm lands in prime locations around Hyderabad.",
    services: [
      "Responsive Real Estate Platform",
      "AARNA GrowthOS Integration",
      "Workflow & Operations Automation",
      "SEO Content & Property Discovery",
    ],
    projectPreview:
      "Developed a responsive real estate website and mobile application featuring location-based property discovery, detailed project information pages, and interactive property showcases. Integrated AARNA GrowthOS, a comprehensive operations management system, to centralize business workflows, streamline customer engagement, automate operational processes, and improve end-to-end lead management and conversion.",
    website: "https://www.aarnainfradevelopers.com/",
    featured: true,
  },
  {
    id: 2,
    name: "Open Plots and Villas (OPV)",
    logo: "/clients/opv-open-plots-villas.png",
    industry: "PropTech & Real Estate",
    location: "Hyderabad, India",
    profile:
      "OPV is an AI-powered real estate discovery platform connecting property buyers, sellers, tenants, real estate promoters, agents, builders, and developers across India. Designed to streamline property discovery through intelligent search, location-based recommendations, verified property listings, and a seamless digital experience, it creates a unified digital ecosystem for India's real estate market.",
    services: [
      "App Development",
      "AI Agent Calling",
      "Social Integrations",
      "Lead Management and CRM",
    ],
    projectPreview:
      "Engineered the property discovery app with AI calling agents, social integrations, and connected lead management CRM.",
    website: "https://www.openplotsandvillas.com/",
    featured: true,
  },
  {
    id: 3,
    name: "Sanjeevani Projects",
    logo: "/clients/sanjeevani-projects.png",
    industry: "Real Estate & Property Development",
    location: "Hyderabad, India",
    profile:
      "Sanjeevani Projects specializes in residential and commercial property development, delivering quality projects with a customer-first approach.",
    services: [
      "Digital Marketing",
      "Social Media and Brand Promotion",
      "Lead Generation & Project Promotion",
      "Website Development",
    ],
    projectPreview:
      "Developed the property showcase website alongside digital marketing, social brand promotion, and targeted lead generation campaigns.",
    featured: false,
  },
  {
    id: 4,
    name: "Win Ridge",
    logo: "/clients/win-ridge.jpg",
    industry: "Real Estate & Infrastructure",
    location: "Hyderabad, India",
    profile:
      "Win Ridge is a forward-thinking real estate company focused on delivering innovative infrastructure solutions and premium residential projects.",
    services: [
      "Website Development",
      "Social Media Creations & Management",
      "SEO, AEO, GEO",
      "Mobile App Development",
    ],
    projectPreview:
      "Delivered a custom website, mobile application, ongoing social media management, and SEO, AEO & GEO growth visibility.",
    featured: false,
  },
];
