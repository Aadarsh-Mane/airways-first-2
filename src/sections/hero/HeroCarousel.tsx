"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type BannerSlide = {
  id: string;
  /** Short name shown in the banner tabs. */
  label: string;
  /** "dark" slides switch the controls to white. */
  tone: "light" | "dark";
  content: ReactNode;
};

type State = "active" | "enter" | "leave" | "idle";

const WIPE_MS = 950;

/**
 * Auto-advancing hero banners.
 * - Each slide is revealed with a horizontal "shutter" wipe led by a red edge.
 * - The tab progress bar *is* the timer: it pauses only for the pause button, keyboard focus or a hidden browser tab.
 * - Swipe on touch screens, arrow keys on the tabs.
 * - Reduced motion: still advances, but without the wipe (global reduced-motion rule).
 */
export function HeroCarousel({ slides, interval = 7000 }: { slides: BannerSlide[]; interval?: number }) {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const [moved, setMoved] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);

  const indexRef = useRef(0);
  const leaveTimer = useRef(0);
  const reduced = useRef(false);
  const touch = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onVis = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      clearTimeout(leaveTimer.current);
    };
  }, []);

  const go = useCallback(
    (to: number, d: 1 | -1) => {
      const cur = indexRef.current;
      const next = ((to % n) + n) % n;
      if (next === cur) return;
      indexRef.current = next;
      setDir(d);
      setLeaving(cur);
      setIndex(next);
      setMoved(true);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = window.setTimeout(() => setLeaving(null), WIPE_MS);
    },
    [n],
  );

  const running = !userPaused && !focusWithin && !pageHidden;

  const stateOf = (i: number): State =>
    i === index ? (moved ? "enter" : "active") : i === leaving ? "leave" : "idle";

  return (
    <div
      className="banner-carousel relative"
      data-dir={dir}
      aria-roledescription="carousel"
      aria-label="AIRWAYS FIRST services"
      onFocus={(e) => {
        // Pause only for keyboard users, not after a mouse click on an arrow or tab.
        if ((e.target as HTMLElement).matches(":focus-visible")) setFocusWithin(true);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false);
      }}
    >
      <div
        className="grid touch-pan-y"
        aria-live={running ? "off" : "polite"}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current = { x: t.clientX, y: t.clientY };
        }}
        onTouchEnd={(e) => {
          const s = touch.current;
          touch.current = null;
          if (!s) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - s.x;
          const dy = t.clientY - s.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) go(indexRef.current + 1, 1);
            else go(indexRef.current - 1, -1);
          }
        }}
      >
        {slides.map((s, i) => {
          const state = stateOf(i);
          const current = i === index;
          return (
            <div
              key={s.id}
              id={`banner-${s.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${s.label}`}
              aria-hidden={!current}
              inert={!current}
              className="banner-slide"
              data-state={state}
            >
              {s.content}
            </div>
          );
        })}
      </div>

      {/* Side arrows over the artwork */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 hidden aspect-[8/3] items-center justify-between px-3 md:flex lg:px-5">
        <SideArrow label="Previous banner" onClick={() => go(index - 1, -1)} d="M15 6l-6 6 6 6" />
        <SideArrow label="Next banner" onClick={() => go(index + 1, 1)} d="M9 6l6 6-6 6" />
      </div>

      {/* Progress tabs: under the artwork on desktop, floating just above the red band on phones */}
      <div className="bg-mist max-md:pointer-events-none max-md:absolute max-md:inset-x-0 max-md:top-[calc(84.4%-46px)] max-md:z-20 max-md:bg-transparent">
        <div className="wrap flex items-center gap-4 py-3 max-md:justify-center max-md:gap-3 sm:gap-8 sm:py-4">
          <ol
            className="flex flex-1 gap-2 max-md:pointer-events-auto max-md:max-w-[150px] max-md:rounded-full max-md:bg-white/85 max-md:px-3 max-md:shadow-sm max-md:backdrop-blur sm:gap-5"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                go(indexRef.current + 1, 1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(indexRef.current - 1, -1);
              }
            }}
          >
            {slides.map((s, i) => (
              <li key={s.id} className="flex-1">
                <button
                  type="button"
                  onClick={() => go(i, i > index ? 1 : -1)}
                  aria-controls={`banner-${s.id}`}
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`Show banner ${i + 1}: ${s.label}`}
                  className="group block w-full py-2 text-left text-charcoal"
                >
                  <span className="relative block h-[3px] overflow-hidden rounded-full bg-charcoal/15">
                    {i === index && (
                      <span
                        key={`${index}-${moved}`}
                        className="banner-fill absolute inset-y-0 left-0 bg-brand"
                        style={{
                          ["--dur" as string]: `${interval}ms`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                        onAnimationEnd={() => {
                          if (!userPaused) go(index + 1, 1);
                        }}
                      />
                    )}
                  </span>
                  <span className="mt-2 hidden items-baseline gap-2 text-[0.8rem] font-semibold sm:flex">
                    <span className="text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`truncate transition-opacity ${
                        i === index ? "opacity-100" : "opacity-55 group-hover:opacity-100"
                      }`}
                    >
                      {s.label}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="flex shrink-0 gap-1.5 text-charcoal max-md:pointer-events-auto">
            <CtrlButton label="Previous banner" onClick={() => go(index - 1, -1)} className="hidden">
              <path d="M15 6l-6 6 6 6" />
            </CtrlButton>
            <CtrlButton label={userPaused ? "Play banners" : "Pause banners"} onClick={() => setUserPaused((p) => !p)}>
              {userPaused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M9 5.5v13M15 5.5v13" />}
            </CtrlButton>
            <CtrlButton label="Next banner" onClick={() => go(index + 1, 1)} className="hidden">
              <path d="M9 6l6 6-6 6" />
            </CtrlButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function SideArrow({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="pointer-events-auto grid size-12 place-items-center rounded-full bg-white/90 text-charcoal shadow-[0_10px_24px_-10px_rgb(31_35_40/0.5)] backdrop-blur transition-colors hover:bg-brand hover:text-white"
    >
      <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
    </button>
  );
}

function CtrlButton({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`grid size-9 place-items-center rounded-[7px] border border-current/20 max-md:size-8 max-md:rounded-full max-md:border-0 max-md:bg-white/85 max-md:shadow-sm max-md:backdrop-blur transition-colors hover:border-brand hover:bg-brand hover:text-white sm:size-10 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        width={18}
        height={18}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}
