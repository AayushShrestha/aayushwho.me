// Form fields in the club style, shared by the signup, booking and heckle forms.
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export const inputClass =
  "w-full bg-club-black border border-club-blue/20 px-4 py-3 text-club-gray-light placeholder-club-gray-light/30 text-sm focus:outline-none focus:border-club-red transition-colors disabled:opacity-50 aria-[invalid=true]:border-club-red";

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
      <span className="mb-1.5 block font-heading text-xs uppercase tracking-widest text-club-gray-light/70">
        {label}
      </span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-club-gray-light/50">{hint}</span>}
      {error && (
        <span className="mt-1 block text-xs text-red-400" role="alert">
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
  "w-full px-6 py-4 bg-club-red text-white font-heading uppercase tracking-widest text-sm hover:bg-club-red-dark transition-colors disabled:opacity-50";
