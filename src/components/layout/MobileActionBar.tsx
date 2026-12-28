"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { RussiaMenuCard } from "@/components/navigation/RussiaTicket";
import {
  ArrowRight,
  ArrowUpRight,
  Close,
  Phone,
  Search,
  WhatsApp,
} from "@/components/ui/icons";
import { company } from "@/data/site";
import { serviceMenu, whatsappLink } from "@/lib/constants/navigation";

const GridIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width={22}
    height={22}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <path d="M17 13.5v7M13.5 17h7" />
  </svg>
);
const BoxIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width={24}
    height={24}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.9}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m3 7.5 9-4.5 9 4.5v9L12 21l-9-4.5v-9Z" />
    <path d="m3 7.5 9 4.5 9-4.5M12 12v9" />
  </svg>
);

function Item({
  label,
  children,
  active,
  ...rest
}: { label: string; children: ReactNode; active?: boolean } & Record<
  string,
  unknown
>) {
  const cls = `relative flex h-full flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold tracking-wide transition-colors ${
    active ? "text-brand" : "text-ink-2 active:text-charcoal"
  }`;
  const inner = (
    <>
      {active && (
        <span
          className="absolute top-0 h-[3px] w-8 rounded-b-full bg-brand"
          aria-hidden="true"
        />
      )}
      {children}
      <span>{label}</span>
    </>
  );
  if ("href" in rest && typeof rest.href === "string") {
    const { href, ...a } = rest as { href: string };
    return href.startsWith("/") ? (
      <Link
        href={href}
        className={cls}
        aria-current={active ? "page" : undefined}
        {...a}
      >
        {inner}
      </Link>
    ) : (
      <a href={href} className={cls} {...a}>
        {inner}
      </a>
    );
  }
  return null;
}

/** App-style bottom navigation on phones: services sheet, tracking, quote, call and WhatsApp. */
export function MobileActionBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    const trigger = triggerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      trigger?.focus();
    };
  }, [open]);

  const onServices = pathname.startsWith("/services");

  return (
    <div className="md:hidden">
      {/* Services sheet */}
      <div
        className={`fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-[2px] transition-opacity duration-200 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Services"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-x-0 bottom-0 z-40 max-h-[82dvh] overflow-y-auto overscroll-contain rounded-t-[16px] bg-white pb-[calc(5.5rem+env(safe-area-inset-bottom))] shadow-[0_-20px_40px_-20px_rgb(31_35_40/0.4)] transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="sticky top-0 z-10 bg-white px-5 pt-3 pb-3">
          <span
            className="mx-auto block h-1 w-10 rounded-full bg-line"
            aria-hidden="true"
          />
          <div className="mt-3 flex items-center justify-between">
            <p className="font-display text-[1.15rem] font-semibold">
              Our services
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close services"
              className="grid size-9 place-items-center rounded-full bg-mist text-charcoal"
            >
              <Close width={18} height={18} />
            </button>
          </div>
        </div>
        <div className="px-5">
          <RussiaMenuCard className="mb-5" />
          {serviceMenu.map((g) => (
            <div key={g.group} className="mb-4">
              <p className="mb-1 text-[0.68rem] font-semibold tracking-[0.14em] text-brand uppercase">
                {g.group}
              </p>
              <ul className="divide-y divide-line border-y border-line">
                {g.items.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      className="flex items-center justify-between py-3 text-[0.95rem] font-medium text-charcoal"
                    >
                      {s.label}{" "}
                      <ArrowUpRight
                        width={17}
                        height={17}
                        className="text-ink-3"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              ["Business account", "/business-account"],
              ["Investors", "/investors"],
              ["Countries", "/countries"],
              ["Industries", "/industries"],
              ["Documents", "/documents"],
              ["Contact us", "/contact-us"],
            ].map(([t, href]) => (
              <Link
                key={href}
                href={href}
                className="flex items-center justify-between rounded-[8px] bg-mist px-3.5 py-3 text-[0.88rem] font-semibold"
              >
                {t} <ArrowRight width={15} height={15} className="text-brand" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bar */}
      <nav
        aria-label="Quick actions"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-16px_rgb(31_35_40/0.35)] backdrop-blur"
      >
        <div className="grid h-[66px] grid-cols-5">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className={`relative flex h-full flex-col items-center justify-center gap-1 text-[0.68rem] font-semibold tracking-wide transition-colors ${
              open || onServices ? "text-brand" : "text-ink-2"
            }`}
          >
            {(open || onServices) && (
              <span
                className="absolute top-0 h-[3px] w-8 rounded-b-full bg-brand"
                aria-hidden="true"
              />
            )}
            <GridIcon />
            <span>Services</span>
          </button>
          <Item
            label="Track"
            href="/track-shipment"
            active={pathname.startsWith("/track-shipment")}
          >
            <Search width={22} height={22} />
          </Item>

          {/* Raised quote button */}
          <Link
            href="/request-a-quote"
            className="relative flex flex-col items-center justify-end pb-2 text-[0.68rem] font-semibold tracking-wide text-charcoal"
            aria-current={
              pathname.startsWith("/request-a-quote") ? "page" : undefined
            }
          >
            <span className="absolute -top-5 grid size-[54px] place-items-center rounded-full bg-brand text-white shadow-[0_10px_20px_-8px_rgb(227_27_35/0.7)] ring-4 ring-white">
              <BoxIcon />
            </span>
            Get Quote
          </Link>

          <Item label="Call" href={company.phoneHref}>
            <Phone width={22} height={22} />
          </Item>
          <Item
            label="WhatsApp"
            href={whatsappLink(
              company.whatsappNumber,
              "Hello AIRWAYS FIRST, I need help with a shipment.",
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsApp width={22} height={22} className="text-[#1f2328]" />
          </Item>
        </div>
      </nav>
    </div>
  );
}
