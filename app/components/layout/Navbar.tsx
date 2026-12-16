"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Link from "next/link";
import BrandLogo from "./BrandLogo";
import CalendlyButton from "../contact/CalendlyButton";
import {
  CORE_SOLUTIONS,
  CORE_INDUSTRIES,
  CORE_PRODUCTS,
} from "@/lib/content/navigation";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Code2,
  Cloud,
  Database,
  BriefcaseBusiness,
  ShieldLock,
  TrendingUp,
  Smartphone,
  MessageCircle,
  Layers,
  Building2,
  ShoppingCart,
  HeartPulse,
  GraduationCap,
  Factory,
  Truck,
  Layers3,
  Lightbulb,
  Plane,
  Landmark,
  Monitor,
  type LucideIcon,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

type DropdownName =
  | "solutions"
  | "industries"
  | "products"
  | "our-work";

type MenuName = DropdownName | null;

// ==========================================
// SOLUTIONS / INDUSTRIES / PRODUCTS
// ==========================================

const solutionIcons: Record<string, LucideIcon> = {
  "ai-intelligent-automation": Sparkles,
  "software-engineering": Code2,
  "saas-cloud-devops": Cloud,
  "data-business-intelligence": Database,
  "crm-erp-business-systems": BriefcaseBusiness,
  "cybersecurity-it-solutions": ShieldLock,
  "web-mobile-experiences": Smartphone,
  "digital-growth-marketing": TrendingUp,
  "opv-connect": MessageCircle,
  "exclusive-branding": Layers,
};

const industryIcons: Record<string, LucideIcon> = {
  "real-estate": Building2,
  "retail-ecommerce": ShoppingCart,
  healthcare: HeartPulse,
  education: GraduationCap,
  manufacturing: Factory,
  logistics: Truck,
  "travel-tourism": Plane,
  "banking-finance": Landmark,
  "enterprise-corporate": Layers3,
  "it-technology": Monitor,
};

const solutions = CORE_SOLUTIONS.map((item) => ({
  ...item,
  icon: solutionIcons[item.id] ?? Sparkles,
}));

const industries = CORE_INDUSTRIES.map((item) => ({
  ...item,
  icon: industryIcons[item.id] ?? Building2,
}));

const products = CORE_PRODUCTS;

// ==========================================
// OUR WORK LINKS
// ==========================================

const ourWorkLinks = [
  {
    title: "Our Valued Clients",
    description: "Businesses who trust OPV AI Realty Tech",
    href: "/valued-clients",
  },
  {
    title: "Client Success Stories",
    description: "Real-world implementations and verified outcomes",
    href: "/case-studies",
  },
  {
    title: "Product Case Studies",
    description: "Deep-dives into OPV platforms and architecture",
    href: "/case-studies#product-case-studies",
  },
  {
    title: "Project Portfolio",
    description: "Client reviews and live deployments",
    href: "/#reviews",
  },
];

// ==========================================
// COMPANY LINKS
// ==========================================

const companyLinks = [
  {
    title: "Our Approach",
    href: "/approach",
  },
  {
    title: "About OPV AI Realty Tech",
    href: "/about",
  },
  {
    title: "Insights",
    href: "/insights",
  },
];

// ==========================================
// MENU CONFIGURATION
// ==========================================

const menuNames: DropdownName[] = [
  "solutions",
  "industries",
  "products",
  "our-work",
];

const menuLabels: Record<DropdownName, string> = {
  solutions: "Solutions",
  industries: "Industries",
  products: "Products",
  "our-work": "OPV Edge",
};

const navLinkClass =
  "text-[13px] font-semibold text-[#263C50] " +
  "transition-colors duration-200 " +
  "hover:text-[#075B3B] " +
  "focus-visible:outline-2 " +
  "focus-visible:outline-offset-4 " +
  "focus-visible:outline-[#075B3B]";

const megaCardClass =
  "group rounded-xl border border-[#E7E7DF] " +
  "bg-white p-4 transition-all duration-200 " +
  "hover:border-[#C6A052]/60 " +
  "hover:bg-[#F8F6F0] hover:shadow-md " +
  "focus-visible:outline-2 " +
  "focus-visible:outline-[#075B3B]";

// ==========================================
// NAVBAR
// ==========================================

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] =
    useState<MenuName>(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [mobileExpanded, setMobileExpanded] =
    useState<MenuName>(null);

  const navbarRef = useRef<HTMLElement>(null);

  const closeAll = useCallback(() => {
    setActiveDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
  }, []);

  const toggleDropdown = (
    name: DropdownName
  ) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  const toggleMobileSection = (
    name: DropdownName
  ) => {
    setMobileExpanded((current) =>
      current === name ? null : name
    );
  };

  // ========================================
  // OUTSIDE CLICK + ESCAPE KEY
  // ========================================

  useEffect(() => {
    const handleOutsideClick = (
      event: MouseEvent
    ) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(
          event.target as Node
        )
      ) {
        setActiveDropdown(null);
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [closeAll]);

  // ========================================
  // RENDER
  // ========================================

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50 border-b border-[#E8E6DF] bg-white text-[#263C50] shadow-sm"
    >
      {/* MAIN NAVBAR */}

      <div className="mx-auto flex h-[78px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 xl:px-10">

        {/* LOGO */}

        <Link
          href="/"
          onClick={closeAll}
          aria-label="OPV AI Realty Tech — Home"
          className="group relative z-10 flex shrink-0 items-center"
        >
          <BrandLogo
            priority
            size="header"
            className="transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </Link>

        {/* ==================================
            DESKTOP NAVIGATION
        ================================== */}

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 font-sans lg:flex xl:gap-7"
        >
          {menuNames.map((name) => (
            <button
              key={name}
              suppressHydrationWarning
              type="button"
              onClick={() =>
                toggleDropdown(name)
              }
              aria-expanded={
                activeDropdown === name
              }
              aria-controls={`opv-desktop-${name}`}
              className={`${navLinkClass} flex items-center gap-1.5 appearance-none bg-transparent border-0 p-0 m-0 cursor-pointer text-[13px] font-semibold leading-normal tracking-normal`}
            >
              {menuLabels[name]}

              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  activeDropdown === name
                    ? "rotate-180 text-[#075B3B]"
                    : ""
                }`}
              />
            </button>
          ))}

          <Link
            href="/approach"
            onClick={closeAll}
            className={navLinkClass}
          >
            Our Approach
          </Link>

          <Link
            href="/about"
            onClick={closeAll}
            className={navLinkClass}
          >
            About
          </Link>

          <Link
            href="/insights"
            onClick={closeAll}
            className={navLinkClass}
          >
            Insights
          </Link>
        </nav>

        {/* DESKTOP CTA */}

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <CalendlyButton
            label="BOOK A CALL"
            variant="nav"
            showExternalArrow={false}
            className="hidden xl:inline-flex"
          />

          <Link
            href="/contact"
            onClick={closeAll}
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#075B3B] px-5 py-3 text-[13px] font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#06472F] hover:shadow-md"
          >
            Let&apos;s Build

            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          suppressHydrationWarning
          type="button"
          onClick={() => {
            setMobileOpen((current) => !current);
            setActiveDropdown(null);
          }}
          aria-label={
            mobileOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={mobileOpen}
          aria-controls="opv-mobile-navigation"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8E6DF] bg-[#F8F6F0] text-[#075B3B] transition hover:bg-[#EDE9DE] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* ==================================
          DESKTOP MEGA MENU
      ================================== */}

      <div
        className={`absolute left-0 right-0 top-full hidden border-t border-[#E8E6DF] bg-[#F8F6F0] shadow-xl lg:block ${
          activeDropdown ? "" : "invisible"
        }`}
        aria-hidden={!activeDropdown}
      >
        {/* SOLUTIONS */}

        <div
          id="opv-desktop-solutions"
          hidden={activeDropdown !== "solutions"}
        >
          {activeDropdown === "solutions" && (
            <div className="mx-auto max-w-[1440px] px-8 py-8 xl:px-12">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#075B3B]">
                    Our Capabilities
                  </p>

                  <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-[#263C50]">
                    Technology that moves business forward.
                  </h2>
                </div>

                <Link
                  href="/solutions"
                  onClick={closeAll}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-[#075B3B] transition-colors hover:text-[#06472F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075B3B]"
                >
                  Explore All Solutions
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid auto-rows-fr grid-cols-5 gap-4">
                {solutions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="group flex h-full flex-col rounded-2xl border border-[#E6EAE6] bg-white p-4 shadow-[0_4px_18px_rgba(38,60,80,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#075B3B]/30 hover:shadow-[0_12px_28px_rgba(7,91,59,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B3B] xl:p-5"
                    >
                      <div className="mb-3.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#075B3B]/[0.09] text-[#075B3B] transition-colors duration-200 group-hover:bg-[#075B3B] group-hover:text-white">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                      </div>

                      <span className="mb-2 inline-block w-fit rounded-full bg-[#F8F6F0] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#075B3B]">
                        {item.division}
                      </span>

                      <h3 className="text-[13px] font-bold leading-snug tracking-tight text-[#263C50] transition-colors group-hover:text-[#075B3B]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-[10px] leading-relaxed text-[#526577]">
                        {item.description}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* INDUSTRIES */}

        <div
          id="opv-desktop-industries"
          hidden={activeDropdown !== "industries"}
        >
          {activeDropdown === "industries" && (
            <div className="mx-auto max-w-[1440px] px-10 py-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#075B3B]">
                    Industries We Serve
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#263C50]">
                    One technology partner. Multiple industries.
                  </h2>
                </div>

                <Link
                  href="/industries"
                  onClick={closeAll}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-[#075B3B] transition-colors hover:text-[#06472F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075B3B]"
                >
                  Explore All Industries
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {industries.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className={`${megaCardClass} flex min-h-[86px] items-center gap-3`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#075B3B]/[0.08] text-[#075B3B] transition group-hover:bg-[#075B3B] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>

                      <span className="text-[13px] font-semibold leading-5 text-[#263C50] group-hover:text-[#075B3B]">
                        {item.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* PRODUCTS */}

        <div
          id="opv-desktop-products"
          hidden={activeDropdown !== "products"}
        >
          {activeDropdown === "products" && (
            <div className="mx-auto max-w-[1440px] px-10 py-8">
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#075B3B]">
                    OPV Ecosystem
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#263C50]">
                    Products and platforms built for business.
                  </h2>
                </div>

                <Link
                  href="/products"
                  onClick={closeAll}
                  className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-bold text-[#075B3B] transition-colors hover:text-[#06472F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075B3B]"
                >
                  Explore All Products
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {products.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeAll}
                    target={
                      item.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className={`${megaCardClass} p-5`}
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6A052]/[0.12] text-[#98732F]">
                      <Layers3 className="h-5 w-5" />
                    </div>

                    <h3 className="text-[13px] font-bold text-[#263C50] group-hover:text-[#075B3B]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-[11px] leading-6 text-[#607080]">
                      {item.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold text-[#075B3B]">
                      Explore
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* OUR WORK */}

        <div
          id="opv-desktop-our-work"
          hidden={activeDropdown !== "our-work"}
        >
          {activeDropdown === "our-work" && (
            <div className="mx-auto max-w-[1440px] px-10 py-8">
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#075B3B]">
                  OPV Edge & Client Success
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#263C50]">
                  Real projects. Real clients. Real results.
                </h2>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {ourWorkLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className={`${megaCardClass} flex h-full flex-col justify-between p-5`}
                  >
                    <div>
                      <h3 className="text-[13px] font-bold text-[#263C50] group-hover:text-[#075B3B]">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-[11px] leading-6 text-[#607080]">
                        {item.description}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold text-[#075B3B]">
                      View
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ==================================
          MOBILE NAVIGATION
      ================================== */}

      {mobileOpen && (
        <div
          id="opv-mobile-navigation"
          className="max-h-[calc(100dvh-78px)] overflow-y-auto border-t border-[#E8E6DF] bg-white px-5 pb-7 pt-4 lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-[600px] flex-col"
          >
            {menuNames.map((name) => {
              const expanded =
                mobileExpanded === name;

              return (
                <div key={name}>
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() =>
                      toggleMobileSection(name)
                    }
                    aria-expanded={expanded}
                    aria-controls={`opv-mobile-${name}`}
                    className="flex w-full items-center justify-between border-b border-[#E8E6DF] py-4 text-left text-[13px] font-semibold text-[#263C50]"
                  >
                    {menuLabels[name]}

                    <ChevronDown
                      className={`h-4 w-4 text-[#075B3B] transition-transform ${
                        expanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    id={`opv-mobile-${name}`}
                    hidden={!expanded}
                  >
                    {expanded && (
                      <div className="space-y-1 rounded-lg bg-[#F8F6F0] p-2">

                        {/* MOBILE SOLUTIONS */}

                        {name === "solutions" &&
                          solutions.map((item) => {
                            const Icon = item.icon;

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeAll}
                                className="flex items-center gap-3 rounded-lg p-3 text-[13px] text-[#263C50] hover:bg-white hover:text-[#075B3B]"
                              >
                                <Icon className="h-4 w-4 shrink-0 text-[#075B3B]" />
                                {item.title}
                              </Link>
                            );
                          })}

                        {/* MOBILE INDUSTRIES */}

                        {name === "industries" &&
                          industries.map((item) => {
                            const Icon = item.icon;

                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={closeAll}
                                className="flex items-center gap-3 rounded-lg p-3 text-[13px] text-[#263C50] hover:bg-white hover:text-[#075B3B]"
                              >
                                <Icon className="h-4 w-4 shrink-0 text-[#075B3B]" />
                                {item.title}
                              </Link>
                            );
                          })}

                        {/* MOBILE PRODUCTS */}

                        {name === "products" &&
                          products.map((item) => (
                            <Link
                              key={item.title}
                              href={item.href}
                              onClick={closeAll}
                              target={
                                item.external
                                  ? "_blank"
                                  : undefined
                              }
                              rel={
                                item.external
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              className="block rounded-lg p-3 hover:bg-white"
                            >
                              <span className="block text-[13px] font-semibold text-[#263C50]">
                                {item.title}
                              </span>

                              <span className="mt-1 block text-[10px] text-[#607080]">
                                {item.description}
                              </span>
                            </Link>
                          ))}

                        {/* MOBILE OUR WORK */}

                        {name === "our-work" &&
                          ourWorkLinks.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={closeAll}
                              className="block rounded-lg p-3 hover:bg-white"
                            >
                              <span className="block text-[13px] font-semibold text-[#263C50]">
                                {item.title}
                              </span>

                              <span className="mt-1 block text-[10px] text-[#607080]">
                                {item.description}
                              </span>
                            </Link>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* COMPANY LINKS */}

            {companyLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className="border-b border-[#E8E6DF] py-4 text-[13px] font-semibold text-[#263C50] transition hover:text-[#075B3B]"
              >
                {item.title}
              </Link>
            ))}

            {/* MOBILE CTA */}

            <Link
              href="/contact"
              onClick={closeAll}
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#075B3B] px-5 py-4 text-[13px] font-bold text-white transition hover:bg-[#06472F]"
            >
              Let&apos;s Build Your Business
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <CalendlyButton
              label="Book 30-Min Call (Calendly)"
              variant="pill-outline"
              className="mt-3 w-full"
            />

            <div className="mt-6 flex items-center justify-center gap-2 text-center text-[10px] tracking-[0.08em] text-[#607080]">
              <Lightbulb className="h-3.5 w-3.5 shrink-0 text-[#C6A052]" />
              AI-POWERED BUSINESS TECHNOLOGY &amp; GROWTH PLATFORM
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
