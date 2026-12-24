import { Check } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { InquiryLink } from "../components/InquiryLink";
import { Reveal } from "../components/Reveal";
import { formatPrice, PRICING_GROUPS, PRICING_NOTE, type PricingPackage } from "../config/pricing";

function PackageCard({ item }: { item: PricingPackage }) {
  const featured = Boolean(item.featured);
  return (
    <article
      className={`row-span-4 grid grid-rows-subgrid gap-y-0 rounded-card p-7 transition-[border-color,transform] duration-300 ease-settle hover:-translate-y-1 sm:p-9 ${
        featured
          ? "border border-electric-400/60 bg-electric-600 text-white"
          : "surface hover:border-electric-400/60"
      }`}
    >
      <header>
        <h3 className="text-[1.3rem] leading-tight tracking-[-0.01em]">{item.name}</h3>
        <p className={`mt-2 leading-snug ${featured ? "text-white/90" : ""}`}>{item.summary}</p>
      </header>
      <p className="mt-7 flex items-baseline gap-2.5 text-mist-50">
        {item.startingPrice === null ? (
          <span className="text-[2.1rem] leading-[1.35] font-[640] tracking-[-0.03em] [font-stretch:116%]">
            Custom Quote
          </span>
        ) : (
          <>
            <span className={featured ? "text-white/90" : "text-mist-300"}>From</span>
            <span className="text-[3.1rem] leading-none font-[640] tracking-[-0.045em] [font-stretch:118%]">
              {formatPrice(item.startingPrice)}
            </span>
          </>
        )}
      </p>
      <ul className={`mt-7 space-y-3 border-t pt-7 ${featured ? "border-white/25" : "border-white/10 text-mist-200"}`}>
        {item.features.map((feature) => (
          <li key={feature} className="flex gap-3 leading-snug">
            <Check
              className={`mt-[0.12em] size-[1.1em] shrink-0 ${featured ? "text-white" : "text-electric-400"}`}
              strokeWidth={2.75}
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
      <InquiryLink
        service={item.service}
        packageName={item.name}
        variant={featured ? "light" : "outline"}
        className="mt-9 w-full"
      >
        Get a Quote<span className="sr-only"> for {item.name}</span>
      </InquiryLink>
    </article>
  );
}

export function Pricing() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const last = PRICING_GROUPS.length - 1;
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="pricing" className="shell py-14 sm:py-16">
      <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-9">
        <div className="max-w-[40rem]">
          <h2 className="text-title">Clear starting prices.</h2>
          <p className="mt-5 text-[1.12rem]">{PRICING_NOTE}</p>
        </div>
        <div
          role="tablist"
          aria-label="Package type"
          onKeyDown={onKeyDown}
          className="relative grid w-full grid-cols-2 rounded-full border border-white/12 bg-ink-900 p-1.5 sm:w-auto"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-electric-500 transition-transform duration-400 ease-settle"
            style={{ transform: `translateX(${active * 100}%)` }}
          />
          {PRICING_GROUPS.map((group, index) => (
            <button
              key={group.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`pricing-tab-${group.id}`}
              aria-selected={active === index}
              aria-controls={`pricing-panel-${group.id}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              className="relative rounded-full px-6 py-2.5 font-semibold text-mist-300 transition-colors hover:text-white aria-selected:text-white"
            >
              {group.label}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-12" delay={0.08}>
        {PRICING_GROUPS.map((group, index) => (
          <div
            key={group.id}
            role="tabpanel"
            id={`pricing-panel-${group.id}`}
            aria-labelledby={`pricing-tab-${group.id}`}
            hidden={active !== index}
          >
            <div className="panel-in grid gap-5 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-y-0">
              {group.packages.map((item) => (
                <PackageCard key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
