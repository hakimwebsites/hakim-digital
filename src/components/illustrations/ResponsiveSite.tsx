import { Monitor, Smartphone } from "lucide-react";
import villa from "../../assets/photos/villa-640.webp";
import { useStepLoop } from "../../lib/hooks";

/** One website layout rearranging itself between a laptop and a phone. */
export function ResponsiveSite() {
  const { ref, step } = useStepLoop(2, 3400);
  const phone = step === 1;
  return (
    <div ref={ref} aria-hidden="true" className="flex h-[21rem] flex-col items-center sm:h-[23rem]">
      <div
        className="@container min-h-0 w-full flex-1 overflow-hidden rounded-xl border border-white/12 bg-ink-950 transition-[max-width] duration-[1100ms] ease-[cubic-bezier(0.6,0,0.2,1)]"
        style={{ maxWidth: phone ? "13rem" : "40rem" }}
      >
        <div className="flex items-center justify-between px-4 py-3 text-[0.8rem] text-mist-200">
          <span className="font-semibold text-mist-50">Your brand</span>
          <span className="hidden gap-3 @[17rem]:flex @sm:gap-4">
            <span>Listings</span>
            <span>Areas</span>
            <span>Contact</span>
          </span>
          <span className="space-y-1 @[17rem]:hidden">
            <span className="block h-0.5 w-4 bg-mist-200" />
            <span className="block h-0.5 w-4 bg-mist-200" />
          </span>
        </div>
        <div className="relative h-40 overflow-hidden">
          <img src={villa} alt="" width={640} height={353} loading="lazy" className="size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-ink-950/90 to-ink-950/10" />
          <div className="absolute inset-x-4 bottom-4 flex flex-col items-start gap-2.5 @sm:flex-row @sm:items-end @sm:justify-between">
            <span className="text-[1.05rem] leading-tight font-semibold text-white [font-stretch:114%] @sm:text-[1.3rem]">
              Find a home that fits
            </span>
            <span className="rounded-full bg-electric-500 px-3 py-1.5 text-[0.78rem] font-semibold text-white">
              Book a viewing
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-2.5 p-4 @[17rem]:grid-cols-3">
          {["Villas", "Flats", "Land"].map((label) => (
            <span
              key={label}
              className="rounded-lg bg-ink-800 px-3 py-2.5 text-[0.85rem] font-medium text-mist-200 @[17rem]:pt-9"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-5 text-[0.9rem]">
        <span className={`flex items-center gap-2 transition-colors duration-500 ${phone ? "text-mist-400" : "text-cyan-400"}`}>
          <Monitor className="size-4" /> Laptop
        </span>
        <span className={`flex items-center gap-2 transition-colors duration-500 ${phone ? "text-cyan-400" : "text-mist-400"}`}>
          <Smartphone className="size-4" /> Phone
        </span>
      </div>
    </div>
  );
}
