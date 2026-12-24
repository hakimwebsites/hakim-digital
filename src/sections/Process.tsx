import { useScroll, useSpring, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useRef } from "react";
import { usePrefersReducedMotion } from "../lib/hooks";

const STEPS = [
  { number: "01", title: "Discovery", text: "We understand your business, goals and challenges." },
  { number: "02", title: "Strategy", text: "We identify the best website or automation solution." },
  { number: "03", title: "Development", text: "We build, integrate, test and refine your solution." },
  {
    number: "04",
    title: "Deployment & Support",
    text: "We deploy your project and provide ongoing support options.",
  },
];

/** The wire passes through a port above each step. */
const WIRE = "M14 60C120 60 200 20 324 20S510 100 633 100S820 40 943 40S1110 60 1200 60";
const PORTS = [
  { x: 14, y: 60 },
  { x: 324, y: 20 },
  { x: 633, y: 100 },
  { x: 943, y: 40 },
];

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const drawn = useTransform(progress, (v) => (reduced ? 1 : Math.max(0.001, v)));

  return (
    <section id="process" className="bg-electric-600 text-white">
      <div className="shell py-20 sm:py-28">
        <h2 className="text-title max-w-[40rem]">From first conversation to a system that runs.</h2>
        <ol ref={ref} className="relative mt-14 grid gap-y-11 lg:mt-12 lg:grid-cols-4 lg:gap-x-10 lg:pt-36">
          <li aria-hidden="true" className="absolute inset-x-0 top-0 hidden lg:block">
            <svg viewBox="0 0 1200 120" className="w-full overflow-visible" fill="none">
              <path d={WIRE} stroke="white" strokeOpacity=".28" strokeWidth="2.5" />
              <m.path d={WIRE} stroke="white" strokeWidth="3.5" strokeLinecap="round" style={{ pathLength: drawn }} />
              {PORTS.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r="11" fill="#1d4fe8" stroke="white" strokeWidth="3.5" />
              ))}
            </svg>
          </li>
          <li aria-hidden="true" className="absolute top-3 bottom-0 left-[0.6rem] w-[3px] rounded-full bg-white/25 lg:hidden">
            <m.span className="block size-full origin-top rounded-full bg-white" style={{ scaleY: drawn }} />
          </li>
          {STEPS.map((step) => (
            <li key={step.number} className="relative pl-12 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-0 size-[1.35rem] rounded-full border-[3.5px] border-white bg-electric-600 lg:hidden"
              />
              <h3 className="text-[1.4rem] leading-tight tracking-[-0.015em] text-white">
                {step.number} – {step.title}
              </h3>
              <p className="mt-3 max-w-[19rem] text-white/90">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
