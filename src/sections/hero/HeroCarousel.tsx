"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type BannerSlide = {
  id: string;
  /** Short name shown in the banner tabs. */
  label: string;
  /** Small icon after the tab label. */
  icon?: ReactNode;
  content: ReactNode;
};

type State = "active" | "enter" | "leave" | "idle";

const WIPE_MS = 950;
/** How long a banner stays after the visitor uses a control inside it. */
const HOLD_MS = 12000;

/**
 * Auto-advancing hero banners.
 * - Each slide is revealed with a horizontal "shutter" wipe led by a red edge.
 * - The tab progress bar *is* the timer: it pauses only for the pause button, keyboard focus or a hidden browser tab.
 * - Using a control inside a banner (city, country, air/sea) holds the banner for a while.
 * - The mouse moves the artwork layers by a few pixels (--px / --py), never for reduced motion or touch.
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
  const [held, setHeld] = useState(false);
  const holdTimer = useRef(0);
  const root = useRef<HTMLDivElement>(null);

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
      clearTimeout(holdTimer.current);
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
      setHeld(false);
      clearTimeout(holdTimer.current);
      clearTimeout(leaveTimer.current);
      leaveTimer.current = window.setTimeout(() => setLeaving(null), WIPE_MS);
    },
    [n],
  );

  const running = !userPaused && !focusWithin && !pageHidden && !held;

  const hold = () => {
    setHeld(true);
    clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => setHeld(false), HOLD_MS);
  };

  const stateOf = (i: number): State =>
    i === index ? (moved ? "enter" : "active") : i === leaving ? "leave" : "idle";

  return (
    <div
      ref={root}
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
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("[data-banner-control]")) hold();
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || reduced.current || !root.current) return;
          const r = e.currentTarget.getBoundingClientRect();
          root.current.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          root.current.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        }}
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

      {/* Progress tabs */}
      <div className="border-b border-line bg-white">
        <div className="wrap flex items-center gap-4 py-2.5 sm:gap-8 sm:py-3.5">
          <ol
            className="flex flex-1 gap-2 sm:gap-5"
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
              <li key={s.id} className="min-w-0 flex-1">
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
                  <span className="mt-2 hidden items-baseline gap-2 text-[0.8rem] font-semibold lg:flex">
                    <span className="text-brand tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`truncate transition-opacity ${
                        i === index ? "opacity-100" : "opacity-55 group-hover:opacity-100"
                      }`}
                    >
                      {s.label}
                    </span>
                    {s.icon}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="flex shrink-0 gap-1.5 text-charcoal">
            <CtrlButton label="Previous banner" onClick={() => go(index - 1, -1)} className="max-sm:hidden">
              <path d="M15 6l-6 6 6 6" />
            </CtrlButton>
            <CtrlButton label={userPaused ? "Play banners" : "Pause banners"} onClick={() => setUserPaused((p) => !p)}>
              {userPaused ? <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /> : <path d="M9 5.5v13M15 5.5v13" />}
            </CtrlButton>
            <CtrlButton label="Next banner" onClick={() => go(index + 1, 1)}>
              <path d="M9 6l6 6-6 6" />
            </CtrlButton>
          </div>
        </div>
      </div>
    </div>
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
      className={`grid size-9 place-items-center rounded-[7px] border border-current/20 transition-colors hover:border-brand hover:bg-brand hover:text-white sm:size-10 ${className}`}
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
