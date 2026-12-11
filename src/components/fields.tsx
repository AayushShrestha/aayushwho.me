// Form fields in the editorial style, shared by the signup, booking and heckle forms.
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export const inputClass =
  "w-full rounded-lg bg-white/70 border border-line px-4 py-3 text-ink placeholder-ink-soft/70 text-base focus:outline-none focus:border-ink focus:ring-2 focus:ring-ink/10 transition-colors disabled:opacity-50 aria-[invalid=true]:border-accent";

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-ink-soft">{hint}</span>}
      {error && (
        <span className="mt-1 block text-xs text-accent" role="alert">
          {error}
        </span>
      )}
    </label>
  );
}

export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input className={inputClass} {...p} />;
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select className={inputClass} {...p} />;
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea className={`${inputClass} min-h-28`} {...p} />
);

/** Off-screen honeypot: people never fill it, bots usually do. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="absolute -left-[9999px] h-px w-px opacity-0"
    />
  );
}

export const submitClass =
  "w-full rounded-full px-6 py-4 bg-accent text-white font-semibold text-base hover:bg-accent-dark transition-colors disabled:opacity-50";

/** The site's buttons, so every page uses the same three. */
export const btn = {
  primary:
    "inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-6 py-3 font-semibold text-white hover:bg-accent-dark transition-colors",
  dark: "inline-flex min-h-11 items-center justify-center rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-ink/85 transition-colors",
  outline:
    "inline-flex min-h-11 items-center justify-center rounded-full border border-ink px-5 py-2.5 font-medium text-ink hover:bg-ink hover:text-paper transition-colors",
  link: "font-medium underline underline-offset-4 decoration-accent decoration-2 hover:text-accent transition-colors",
};
