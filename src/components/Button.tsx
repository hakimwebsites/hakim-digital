import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const base =
  "group/button inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-base font-semibold leading-tight whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70";

const variants = {
  primary: "bg-electric-500 text-white hover:bg-[#1f5bf2]",
  light: "bg-mist-50 text-ink-950 hover:bg-white",
  outline:
    "border border-mist-300/35 text-mist-50 hover:border-electric-400 hover:bg-electric-500/12",
};

type Variant = keyof typeof variants;
type Shared = { variant?: Variant; children: ReactNode; className?: string };

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: Shared & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a {...props} className={`${base} ${variants[variant]} ${className}`} />;
}

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button {...props} type={type} className={`${base} ${variants[variant]} ${className}`} />;
}
