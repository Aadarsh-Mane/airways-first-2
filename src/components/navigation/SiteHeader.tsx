"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { RussiaMenuCard, RussiaStrip, RussiaTicket } from "@/components/navigation/RussiaTicket";
import { buttonClass } from "@/components/ui/Button";
import { ArrowRight, ChevronDown, Close, Menu, Phone, Search, WhatsApp } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { company } from "@/data/site";
import { primaryNav, serviceMenu, SHOW_ROADMAP_BADGES, whatsappLink } from "@/lib/constants/navigation";

function Soon({ live, dark = false }: { live: boolean; dark?: boolean }) {
  if (live || !SHOW_ROADMAP_BADGES) return null;
  return (
    <span
      className={`ml-1 rounded-[4px] px-1 py-[1px] text-[0.58rem] font-semibold tracking-wide uppercase ${
        dark ? "bg-white/10 text-white/60" : "bg-mist text-ink-3"
      }`}
    >
      Soon
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMegaOpen(false);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) {
        setMegaOpen(false);
        megaBtn.current?.focus();
      }
      setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Utility strip */}
      <div className="hidden bg-charcoal text-[0.8rem] text-white/75 md:block">
        <div className="wrap flex h-10 items-center justify-between gap-6">
          <p className="truncate">
            International courier and cargo since {company.foundedYear}
          </p>
          <ul className="flex shrink-0 items-center gap-5 xl:gap-6">
            <li>
              <Link href="/business-account" className="font-medium text-white hover:text-white/80">
                Business Account
              </Link>
            </li>
            <li className="hidden lg:block">
              <Link href="/investors" className="hover:text-white">
                Investors
              </Link>
            </li>
            <li>
              <Link href="/track-shipment" className="inline-flex items-center gap-2 font-medium text-white hover:text-white/80">
                <Search width={15} height={15} className="text-brand" /> Track Shipment
              </Link>
            </li>
            <li>
              <a href={company.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                <Phone width={15} height={15} /> {company.phoneDisplay}
              </a>
            </li>
            <li className="hidden lg:block">
              <a href={`mailto:${company.email}`} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I need help with a shipment.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <WhatsApp width={15} height={15} /> WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b bg-white transition-shadow duration-300 ${
          scrolled ? "border-line shadow-[0_6px_24px_-14px_rgb(31_35_40/0.35)]" : "border-line/70"
        }`}
      >
        <div className="h-[3px] bg-brand" aria-hidden="true" />
        <div className="wrap flex h-[72px] items-center justify-between gap-4 lg:h-[78px]">
          <Logo />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) =>
                item.label === "Services" ? (
                  <li key={item.href} onMouseEnter={openMega} onMouseLeave={scheduleClose}>
                    <button
                      ref={megaBtn}
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="services-menu"
                      onClick={() => setMegaOpen((v) => !v)}
                      className={`relative inline-flex h-[78px] items-center gap-1 px-2 text-[0.88rem] whitespace-nowrap 2xl:px-2.5 2xl:text-[0.9rem] font-medium transition-colors ${
                        megaOpen || isActive(item.href) ? "text-brand" : "text-charcoal hover:text-brand"
                      }`}
                    >
                      Services
                      <ChevronDown
                        width={16}
                        height={16}
                        className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}
                      />
                      <span
                        className={`absolute inset-x-2.5 bottom-0 h-[3px] bg-brand transition-opacity ${
                          megaOpen ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`relative inline-flex h-[78px] items-center px-2 text-[0.88rem] whitespace-nowrap 2xl:px-2.5 2xl:text-[0.9rem] font-medium transition-colors ${
                        isActive(item.href) ? "text-brand" : "text-charcoal hover:text-brand"
                      }`}
                    >
                      {item.label}
                      <Soon live={item.live} />
                      {isActive(item.href) && <span className="absolute inset-x-2.5 bottom-0 h-[3px] bg-brand" />}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <RussiaTicket active={isActive("/mumbai-to-russia")} />
            <Link
              href="/track-shipment"
              className="hidden h-11 items-center gap-2 rounded-[var(--radius-btn)] px-3 text-[0.9rem] font-semibold whitespace-nowrap text-charcoal hover:bg-mist lg:inline-flex xl:hidden"
            >
              <Search width={18} height={18} className="text-brand" /> Track Shipment
            </Link>
            <Link href="/request-a-quote" className={buttonClass("primary", "!hidden !h-11 !px-5 text-[0.88rem] whitespace-nowrap sm:!inline-flex")}>
              Get a Quote
            </Link>
            <button
              type="button"
              className="inline-grid size-11 place-items-center rounded-[var(--radius-btn)] border border-line text-charcoal xl:hidden"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>

        <RussiaStrip />

        {/* Services mega menu */}
        <div
          id="services-menu"
          onMouseEnter={openMega}
          onMouseLeave={scheduleClose}
          className={`absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_24px_40px_-24px_rgb(31_35_40/0.35)] xl:block ${
            megaOpen ? "visible opacity-100" : "invisible opacity-0"
          } transition-[opacity,visibility] duration-200`}
        >
          <div className="wrap grid grid-cols-12 gap-8 py-9">
            <div className="col-span-8 grid grid-cols-4 gap-8">
              {serviceMenu.map((col) => (
                <div key={col.group}>
                  <p className="eyebrow border-b border-line pb-3 text-ink-3">{col.group}</p>
                  <ul className="mt-3 space-y-1">
                    {col.items.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          tabIndex={megaOpen ? 0 : -1}
                          className="group flex items-center justify-between rounded-md py-2 text-[0.92rem] font-medium text-charcoal hover:text-brand"
                        >
                          <span>{s.label}</span>
                          <ArrowRight
                            width={15}
                            height={15}
                            className="-translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="relative col-span-4 min-h-[190px] overflow-hidden rounded-[var(--radius-panel)] bg-mist p-6">
              <p className="eyebrow text-brand">Need help?</p>
              <p className="mt-2 max-w-[14rem] font-display text-lg leading-snug font-semibold text-charcoal">
                Not sure which service you need?
              </p>
              <Link
                href="/request-a-quote"
                tabIndex={megaOpen ? 0 : -1}
                className="mt-4 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-brand hover:text-brand-dark"
              >
                Send us the details <ArrowRight width={16} height={16} />
              </Link>
              <Image
                src="/images/road.webp"
                alt=""
                width={1629}
                height={779}
                sizes="240px"
                className="pointer-events-none absolute -right-6 -bottom-2 w-[48%]"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / tablet drawer */}
      <div
        className={`fixed inset-0 z-[60] transition-[visibility] duration-300 xl:hidden ${drawerOpen ? "visible" : "invisible"}`}
        aria-hidden={!drawerOpen}
      >
        <div
          className={`absolute inset-0 bg-charcoal/50 transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-white transition-transform duration-300 ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[75px] items-center justify-between border-b border-line px-5">
            <Logo />
            <button
              type="button"
              className="inline-grid size-11 place-items-center rounded-[var(--radius-btn)] border border-line"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <Close />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <RussiaMenuCard className="mb-3" />
            <Link
              href="/track-shipment"
              className="mb-4 flex items-center justify-between rounded-[var(--radius-panel)] bg-mist px-4 py-3.5 font-semibold"
            >
              <span className="inline-flex items-center gap-2.5">
                <Search width={18} height={18} className="text-brand" /> Track your shipment
              </span>
              <ArrowRight width={18} height={18} />
            </Link>

            <Link href="/business-account" className="mb-4 flex items-center justify-between rounded-[var(--radius-panel)] bg-charcoal px-4 py-3.5 text-white">
              <span>
                <span className="block font-semibold">Open a business account</span>
                <span className="block text-[0.85rem] text-white/70">For companies that ship regularly</span>
              </span>
              <ArrowRight width={18} height={18} />
            </Link>

            <ul className="divide-y divide-line border-y border-line">
              {primaryNav
                .filter((n) => n.label !== "Services")
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`flex items-center py-3.5 text-[1rem] font-medium ${
                        isActive(item.href) ? "text-brand" : "text-charcoal"
                      }`}
                    >
                      {item.label}
                      <Soon live={item.live} />
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/investors" className={`flex items-center py-3.5 text-[1rem] font-medium ${isActive("/investors") ? "text-brand" : "text-charcoal"}`}>
                  Investors
                </Link>
              </li>
            </ul>

            <p className="eyebrow mt-7 text-ink-3">Services</p>
            <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
              {serviceMenu.map((col) => (
                <div key={col.group}>
                  <p className="text-[0.8rem] font-semibold text-brand">{col.group}</p>
                  <ul className="mt-1.5">
                    {col.items.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="block py-1.5 text-[0.95rem] text-charcoal">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
            <a href={company.phoneHref} className={buttonClass("outline", "!h-11")}>
              <Phone width={17} height={17} /> Call
            </a>
            <a
              href={whatsappLink(company.whatsappNumber, "Hello AIRWAYS FIRST, I need help with a shipment.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline", "!h-11")}
            >
              <WhatsApp width={17} height={17} /> WhatsApp
            </a>
            <Link href="/request-a-quote" className={buttonClass("primary", "col-span-2 !h-12")}>
              Get a Quote
            </Link>
            <SocialLinks tone="light" className="col-span-2 justify-center pt-1" />
          </div>
        </div>
      </div>
    </>
  );
}
