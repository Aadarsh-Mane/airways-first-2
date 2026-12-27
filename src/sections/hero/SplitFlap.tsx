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

/** A short code or word on split-flap tiles. Flips whenever `word` changes. */
export function FlapWord({ word, tiles }: { word: string; tiles: number }) {
  return (
    <span className="flap-board flap-light" aria-hidden="true">
      {pad(word, tiles).map((ch, i) => (
        <Tile key={i} target={ch} delay={i * 60} />
      ))}
    </span>
  );
}
