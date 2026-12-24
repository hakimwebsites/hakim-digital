/** The mark: an H drawn as two workflow nodes joined by a wire. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
      <rect x="3" y="3" width="8" height="26" rx="3" fill="#f4f7ff" />
      <rect x="21" y="3" width="8" height="26" rx="3" fill="#2f6bff" />
      <path d="M11 21.5c5.5 0 4.5-11 10-11" stroke="#48e1ff" strokeWidth="3" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5 text-mist-50">
      <LogoMark className="size-8 shrink-0" />
      <span className="text-[1.05rem] font-[680] tracking-[-0.01em] whitespace-nowrap [font-stretch:118%]">
        Hakim Digital
      </span>
    </span>
  );
}
