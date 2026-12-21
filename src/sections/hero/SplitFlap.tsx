"use client";

import { useEffect, useRef, useState } from "react";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function pad(word: string, tiles: number) {
  return word.toUpperCase().padEnd(tiles, " ").slice(0, tiles).split("");
}

/** One flap. Flicks through a few letters before settling, like a departures board. */
function Tile({ target, delay }: { target: string; delay: number }) {
  const [shown, setShown] = useState(target);
  const [prev, setPrev] = useState(target);
  const [tick, setTick] = useState(0);
  const current = useRef(target);

  useEffect(() => {
    if (target === current.current) return;
    const steps = target === " " ? 2 : 3 + Math.floor(Math.random() * 3);
    const timers: number[] = [];
    for (let i = 1; i <= steps; i++) {
      timers.push(
        window.setTimeout(() => {
          const next = i === steps ? target : CHARSET[Math.floor(Math.random() * CHARSET.length)];
          setPrev(current.current);
          current.current = next;
          setShown(next);
          setTick((t) => t + 1);
        }, delay + i * 70),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [target, delay]);

  return (
    <span className="flap-tile">
      <span className="flap-char">{shown === " " ? "\u00a0" : shown}</span>
      {tick > 0 && (
        <span key={tick} className="flap-fold" aria-hidden="true">
          <span className="flap-char">{prev === " " ? "\u00a0" : prev}</span>
        </span>
      )}
    </span>
  );
}

export function SplitFlap({ words, hold = 2600, tiles = 9 }: { words: string[]; hold?: number; tiles?: number }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Rest a little longer on the first word ("the world") each cycle.
    const id = window.setTimeout(
      () => setIndex((i) => (i + 1) % words.length),
      index === 0 ? hold + 1800 : hold,
    );
    return () => clearTimeout(id);
  }, [index, words.length, hold]);

  const letters = pad(words[index], tiles);
  return (
    <span className={`flap-board${index === 0 ? " is-home" : ""}`} aria-hidden="true">
      {letters.map((ch, i) => (
        <Tile key={i} target={ch} delay={i * 45} />
      ))}
    </span>
  );
}
