import { ChevronDown } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

export const controlStyle =
  "block w-full rounded-field border border-mist-400/45 bg-ink-950 px-4 py-3 text-base leading-normal text-mist-50 placeholder:text-mist-400 transition-colors hover:border-mist-300/70 focus:border-electric-400 focus:outline-2 focus:outline-offset-0 focus:outline-electric-500/50 aria-invalid:border-danger-300 disabled:opacity-60";

type Common = { name: string; label: string; error?: string; hint?: string; optional?: boolean };

const describedBy = (name: string, error?: string, hint?: string) =>
  [error && `error-${name}`, hint && `hint-${name}`].filter(Boolean).join(" ") || undefined;

export function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`error-${name}`} className="mt-2 text-[0.95rem] leading-snug text-danger-300">
      {error}
    </p>
  );
}

export function FieldShell({
  name,
  label,
  error,
  hint,
  optional,
  children,
}: Common & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`field-${name}`} className="mb-2 block text-[0.98rem] font-medium text-mist-50">
        {label}
        {optional && <span className="font-normal text-mist-400"> (optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`hint-${name}`} className="mt-2 text-[0.92rem] leading-snug text-mist-400">
          {hint}
        </p>
      )}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function TextField({
  name,
  label,
  error,
  hint,
  optional,
  ...input
}: Common & Omit<ComponentPropsWithoutRef<"input">, "name">) {
  return (
    <FieldShell {...{ name, label, error, hint, optional }}>
      <input
        {...input}
        id={`field-${name}`}
        name={name}
        className={controlStyle}
        aria-required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, error ? undefined : hint)}
      />
    </FieldShell>
  );
}

export function TextArea({
  name,
  label,
  error,
  hint,
  optional,
  ...input
}: Common & Omit<ComponentPropsWithoutRef<"textarea">, "name">) {
  return (
    <FieldShell {...{ name, label, error, hint, optional }}>
      <textarea
        {...input}
        id={`field-${name}`}
        name={name}
        className={`${controlStyle} min-h-36 resize-y`}
        aria-required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(name, error, error ? undefined : hint)}
      />
    </FieldShell>
  );
}

export function SelectField({
  name,
  label,
  error,
  hint,
  optional,
  children,
  value,
  ...input
}: Common & Omit<ComponentPropsWithoutRef<"select">, "name">) {
  return (
    <FieldShell {...{ name, label, error, hint, optional }}>
      <div className="relative">
        <select
          {...input}
          value={value}
          id={`field-${name}`}
          name={name}
          className={`${controlStyle} appearance-none pr-11 ${value ? "" : "text-mist-400"}`}
          aria-required={!optional}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(name, error, error ? undefined : hint)}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-mist-300"
          aria-hidden="true"
        />
      </div>
    </FieldShell>
  );
}
