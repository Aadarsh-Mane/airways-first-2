"use client";

import { useState } from "react";
import { ChevronDown } from "@/components/ui/icons";
import { originCities } from "@/data/origin-cities";

type Props = {
  id: string;
  value: string;
  onChange: (city: string) => void;
  className: string;
  invalid?: boolean;
  describedBy?: string;
};

const OTHER = "__other";

/** Origin city: our four pickup cities in a native list, plus free text for any other city. */
export function OriginCity({ id, value, onChange, className, invalid, describedBy }: Props) {
  const listed = (originCities as readonly string[]).includes(value);
  const [other, setOther] = useState(!listed && value !== "");
  const aria = { "aria-invalid": invalid || undefined, "aria-describedby": describedBy };

  if (other) {
    return (
      <div className="relative">
        <input
          id={id}
          className={`${className} pr-16`}
          placeholder="Enter city"
          autoFocus={value === ""}
          autoComplete="address-level2"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          {...aria}
        />
        <button
          type="button"
          onClick={() => {
            setOther(false);
            onChange(originCities[0]);
          }}
          className="absolute inset-y-0 right-0 px-3.5 text-[0.8rem] font-semibold text-brand hover:text-brand-dark"
        >
          List
        </button>
      </div>
    );
  }
  return (
    <div className="relative">
      <select
        id={id}
        className={`${className} cursor-pointer appearance-none pr-10`}
        value={listed ? value : originCities[0]}
        onChange={(e) => {
          if (e.target.value === OTHER) {
            setOther(true);
            onChange("");
          } else onChange(e.target.value);
        }}
        {...aria}
      >
        {originCities.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
        <option value={OTHER}>Other city</option>
      </select>
      <ChevronDown width={18} height={18} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-ink-3" />
    </div>
  );
}
