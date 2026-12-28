import type { ReactNode } from "react";

/** Shared field styles and label/error wrapper for the longer forms. */
export const fieldClass =
  "h-12 w-full rounded-[7px] border border-line bg-mist px-3.5 text-[0.95rem] text-charcoal placeholder:text-ink-3 transition-colors focus:border-charcoal focus:bg-white focus:outline-none aria-[invalid=true]:border-brand";
export const labelClass = "mb-1.5 block text-[0.78rem] font-semibold text-ink-2";
export const selectClass = `${fieldClass} select-arrow cursor-pointer appearance-none pr-10`;

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export function Field({
  id,
  label,
  required,
  hint,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="text-brand" aria-hidden="true"> *</span>}
        {hint && <span className="font-normal text-ink-3"> ({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-[0.78rem] text-brand">
          {error}
        </p>
      )}
    </div>
  );
}
