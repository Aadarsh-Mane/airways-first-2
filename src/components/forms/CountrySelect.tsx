"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, Search } from "@/components/ui/icons";
import {
  COUNTRY_COUNT,
  countries as all,
  destinationCountries,
  popularCodes,
  searchCountries,
  type Country,
} from "@/data/countries";

type Props = {
  id?: string;
  value: string;
  onChange: (name: string) => void;
  placeholder?: string;
  /** Include India (e.g. for an import origin or domestic shipment). */
  includeIndia?: boolean;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
};

/**
 * Searchable country picker (ARIA 1.2 combobox + listbox).
 * Type a country, ISO code, or a city/alias ("Dubai", "UK", "Toronto").
 */
export function CountrySelect({
  id: idProp,
  value,
  onChange,
  placeholder = "Search 197 countries",
  includeIndia = false,
  invalid,
  describedBy,
  className = "",
}: Props) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  const base = useMemo(
    () => (includeIndia ? [...all].sort((a, b) => a.name.localeCompare(b.name)) : destinationCountries),
    [includeIndia],
  );
  const popular = useMemo(
    () => popularCodes.map((c) => base.find((x) => x.code === c)).filter((x): x is Country => Boolean(x)),
    [base],
  );

  // With no query: popular first, then everything A–Z.
  const results = useMemo(() => (query.trim() ? searchCountries(base, query) : [...popular, ...base]), [base, popular, query]);
  const popularCount = query.trim() ? 0 : popular.length;

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const choose = (c: Country) => {
    onChange(c.name);
    setQuery("");
    setOpen(false);
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) setOpen(true);
      else setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Home" && open) {
      setActive(0);
    } else if (e.key === "End" && open) {
      setActive(results.length - 1);
    } else if (e.key === "Enter") {
      if (open && results[active]) {
        e.preventDefault();
        choose(results[active]);
      }
    } else if (e.key === "Escape") {
      if (open) {
        e.preventDefault();
        e.stopPropagation();
      }
      setOpen(false);
      setQuery("");
    } else if (e.key === "Tab") {
      setOpen(false);
      setQuery("");
    }
  };

  const selected = all.find((c) => c.name === value);
  const optionId = (i: number) => `${id}-opt-${i}`;

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className="relative">
        {selected && !open ? (
          <span
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 rounded-[4px] bg-charcoal px-1.5 py-0.5 text-[0.66rem] font-bold tracking-wider text-white"
            aria-hidden="true"
          >
            {selected.code}
          </span>
        ) : (
          <Search
            width={16}
            height={16}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3"
          />
        )}
        <input
          ref={inputRef}
          id={id}
          type="text"
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? optionId(active) : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          autoComplete="off"
          spellCheck={false}
          placeholder={value || placeholder}
          value={open ? query : value}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onKeyDown={onKey}
          className={`h-12 w-full rounded-[7px] border border-line bg-mist pr-10 text-[0.95rem] text-charcoal transition-colors placeholder:text-ink-3 focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand ${
            selected && !open ? "pl-14" : "pl-10"
          } ${value && open ? "placeholder:text-charcoal/60" : ""}`}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onMouseDown={(e) => {
            e.preventDefault();
            setOpen((o) => !o);
            inputRef.current?.focus();
          }}
          className="absolute inset-y-0 right-0 grid w-10 place-items-center text-charcoal"
        >
          <ChevronDown width={16} height={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 overflow-hidden rounded-[8px] bg-white shadow-[0_24px_48px_-16px_rgb(31_35_40/0.35)] ring-1 ring-line sm:min-w-[20rem]">
          <div className="flex items-center justify-between border-b border-line bg-mist px-3.5 py-2 text-[0.7rem] font-semibold tracking-[0.1em] text-ink-3 uppercase">
            <span>{query.trim() ? `${results.length} match${results.length === 1 ? "" : "es"}` : "Popular destinations"}</span>
            <span className="tabular-nums">{COUNTRY_COUNT} countries</span>
          </div>
          <ul ref={listRef} id={listId} role="listbox" aria-label="Countries" className="max-h-72 overflow-y-auto overscroll-contain py-1">
            {results.length === 0 && (
              <li className="px-4 py-5 text-[0.9rem] text-ink-2" role="presentation">
                No country matches “{query}”. Check the spelling, or type the country&apos;s two-letter code.
              </li>
            )}
            {results.map((c, i) => (
              <li
                key={`${c.code}-${i}`}
                id={optionId(i)}
                data-index={i}
                role="option"
                aria-selected={c.name === value}
                onMouseDown={(e) => {
                  e.preventDefault();
                  choose(c);
                }}
                onMouseMove={() => setActive(i)}
                className={`flex cursor-pointer items-center gap-3 px-3.5 py-2 text-[0.92rem] ${
                  i === active ? "bg-mist" : ""
                } ${i === popularCount && popularCount > 0 ? "mt-1 border-t border-line pt-3" : ""}`}
              >
                <span
                  className={`w-8 shrink-0 rounded-[4px] border py-0.5 text-center text-[0.66rem] font-bold tracking-wider ${
                    i === active ? "border-brand bg-brand text-white" : "border-line text-ink-2"
                  }`}
                >
                  {c.code}
                </span>
                <span className="min-w-0 flex-1 truncate text-charcoal">{c.name}</span>
                <span className="hidden shrink-0 text-[0.72rem] text-ink-3 sm:inline">{c.region}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
