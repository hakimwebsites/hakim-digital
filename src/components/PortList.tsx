/** Feature list whose markers are drawn like workflow connection ports. */
export function PortList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex items-baseline gap-3 text-mist-200">
          <svg viewBox="0 0 18 10" className="h-2.5 w-[1.125rem] shrink-0 self-center" aria-hidden="true" fill="none">
            <circle cx="5" cy="5" r="3.5" stroke="#6b98ff" strokeWidth="2" />
            <path d="M9 5h9" stroke="#6b98ff" strokeOpacity=".45" strokeWidth="2" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  );
}
