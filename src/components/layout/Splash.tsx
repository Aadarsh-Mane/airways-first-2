"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/brand/Logo";

// Fixed barcode pattern (width of each bar in px; gaps alternate in CSS).
const BARS = [3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 3, 1, 4, 1, 2, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 1, 4, 1, 1, 3, 2];

const MIN_MS = 1500; // shortest the splash runs
const MAX_MS = 4000; // never hold the visitor longer than this
const KEY = "af-splash-seen";

function stage(p: number) {
  if (p < 34) return "Labelling";
  if (p < 68) return "Loading";
  if (p < 100) return "Departing";
  return "Cleared";
}

/**
 * First-visit splash: an air-waybill barcode is scanned in as the page loads,
 * then the screen lifts away like a warehouse roller shutter.
 * Shown once per browser session; skipped for reduced motion (see the inline script in layout.tsx).
 */
export function Splash() {
  const [phase, setPhase] = useState<"run" | "leave" | "done">("run");
  const [progress, setProgress] = useState(0);
  const leaving = useRef(false);

  const finish = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    setProgress(100);
    setPhase("leave");
    document.documentElement.classList.remove("splash-active");
    window.setTimeout(() => setPhase("done"), 900);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("no-splash")) {
      setPhase("done");
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    root.classList.add("splash-active");

    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);

    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = now - start;
      const eased = 1 - Math.pow(1 - Math.min(t / MIN_MS, 1), 3);
      let p = eased * 100;
      if (!loaded && t < MAX_MS) p = Math.min(p, 92); // wait at the gate until the page has loaded
      setProgress(Math.round(p));
      if (p >= 100 || t >= MAX_MS) {
        window.setTimeout(finish, 220);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("keydown", onKey);
      root.classList.remove("splash-active");
    };
  }, [finish]);

  if (phase === "done") return null;

  return (
    <div
      className={`splash ${phase === "leave" ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading AIRWAYS FIRST"
    >
      <div className="splash-inner">
        <div className="flex items-center gap-3">
          <LogoMark className="size-11" />
          <span className="font-display text-[1.25rem] leading-none font-bold tracking-[0.02em] text-white">
            AIRWAYS <span className="text-brand">FIRST</span>
          </span>
        </div>

        {/* Air waybill being scanned */}
        <div className="mt-10 w-[min(20rem,78vw)]">
          <div className="flex items-center justify-between text-[0.66rem] font-semibold tracking-[0.18em] text-white/45 uppercase">
            <span>Air Waybill</span>
            <span>BOM</span>
          </div>
          <div className="relative mt-3 h-14">
            <div className="absolute inset-0 flex items-stretch justify-between" aria-hidden="true">
              {BARS.map((w, i) => (
                <span key={i} className="bg-white/10" style={{ width: w }} />
              ))}
            </div>
            <div
              className="absolute inset-0 flex items-stretch justify-between"
              style={{ clipPath: `inset(0 ${100 - progress}% 0 0)` }}
              aria-hidden="true"
            >
              {BARS.map((w, i) => (
                <span key={i} className="bg-white" style={{ width: w }} />
              ))}
            </div>
            <span
              className="splash-laser"
              style={{ left: `${progress}%`, opacity: progress >= 100 ? 0 : 1 }}
              aria-hidden="true"
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-[0.8rem] font-medium">
            <span className="text-white/80">{stage(progress)}</span>
            <span className="text-white/45 tabular-nums">{String(progress).padStart(3, "0")}%</span>
          </div>
        </div>
      </div>

      <button type="button" onClick={finish} className="splash-skip">
        Skip
      </button>

      {/* Bottom rail of the shutter */}
      <div className="splash-rail" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
