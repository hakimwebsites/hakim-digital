import { useInView } from "framer-motion";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** True when the visitor's device asks for less motion. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

/**
 * A looping counter for illustrations. It only ticks while the element is on
 * screen, so nothing animates out of sight. With reduced motion it stays on
 * the last step, which shows the finished state.
 */
export function useStepLoop(steps: number, interval: number) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduced = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!visible || reduced) return;
    const timer = setInterval(() => setTick((t) => t + 1), interval);
    return () => clearInterval(timer);
  }, [visible, reduced, interval]);

  return {
    ref,
    step: reduced ? steps - 1 : tick % steps,
    round: reduced ? 0 : Math.floor(tick / steps),
  };
}
