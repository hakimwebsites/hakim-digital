import { Check } from "lucide-react";
import { useStepLoop } from "../../lib/hooks";

const DAYS = 14;
const LEADS = [
  { name: "Villa inquiry", reminders: [2, 5], replied: 6 },
  { name: "Office lease", reminders: [2, 5, 9], replied: 11 },
  { name: "Land plot", reminders: [3, 7, 12], replied: null },
  { name: "Two-bed flat", reminders: [2], replied: 3 },
  { name: "Shop unit", reminders: [4, 8, 13], replied: null },
];

const at = (day: number) => `${(day / DAYS) * 100}%`;

/** Portfolio illustration: two weeks of scheduled reminders, one row per sample lead. */
export function FollowUpTimeline() {
  const { ref, step } = useStepLoop(DAYS + 5, 420);
  const day = Math.min(step, DAYS);
  return (
    <div ref={ref} aria-hidden="true" className="flex h-full flex-col justify-center px-5 py-9 sm:px-9">
      <div className="grid grid-cols-[6.5rem_1fr] gap-x-4 text-[0.9rem] sm:grid-cols-[7.5rem_1fr]">
        <span className="text-mist-400">Lead</span>
        <span className="flex justify-between text-mist-400">
          <span>Day 0</span>
          <span>Day 7</span>
          <span>Day 14</span>
        </span>
      </div>
      <div className="relative mt-4">
        {LEADS.map((lead) => {
          const end = lead.replied ?? DAYS;
          const reached = Math.min(day, end);
          const done = lead.replied !== null && day >= lead.replied;
          return (
            <div key={lead.name} className="grid grid-cols-[6.5rem_1fr] items-center gap-x-4 sm:grid-cols-[7.5rem_1fr]">
              <span className="truncate py-3 text-[0.95rem] font-medium text-mist-50">{lead.name}</span>
              <span className="relative block h-px bg-white/12">
                <span
                  className="absolute inset-y-[-1px] left-0 w-full origin-left bg-electric-500 transition-transform duration-[420ms] ease-linear"
                  style={{ transform: `scaleX(${reached / DAYS})` }}
                />
                {lead.reminders.map((r) => (
                  <span
                    key={r}
                    className={`absolute top-1/2 size-3 -translate-1/2 rounded-full border-2 transition-[background-color,border-color,scale] duration-300 ${
                      day >= r ? "scale-110 border-cyan-400 bg-cyan-400" : "border-ink-600 bg-ink-900"
                    }`}
                    style={{ left: at(r) }}
                  />
                ))}
                {lead.replied !== null && (
                  <span
                    className={`absolute top-1/2 grid size-6 -translate-1/2 place-items-center rounded-full bg-electric-500 text-white transition-[opacity,scale] duration-300 ${
                      done ? "opacity-100" : "scale-50 opacity-0"
                    }`}
                    style={{ left: at(lead.replied) }}
                  >
                    <Check className="size-3.5" strokeWidth={3.5} />
                  </span>
                )}
              </span>
            </div>
          );
        })}
        <div className="pointer-events-none absolute inset-y-0 right-0 left-[7.5rem] sm:left-[8.5rem]">
          <span
            className="absolute inset-y-0 w-px bg-cyan-400/60 transition-[left] duration-[420ms] ease-linear"
            style={{ left: at(day) }}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9rem] text-mist-300">
        <span className="flex items-center gap-2.5">
          <span className="size-3 rounded-full bg-cyan-400" /> Reminder sent
        </span>
        <span className="flex items-center gap-2.5">
          <span className="grid size-5 place-items-center rounded-full bg-electric-500 text-white">
            <Check className="size-3" strokeWidth={3.5} />
          </span>
          Lead replied, reminders stop
        </span>
      </div>
    </div>
  );
}
