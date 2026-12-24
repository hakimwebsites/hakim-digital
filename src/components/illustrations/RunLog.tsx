import { Check, RotateCw } from "lucide-react";
import { useStepLoop } from "../../lib/hooks";

const RUNS = [
  { name: "New lead captured", detail: "Website form" },
  { name: "Lead qualified by AI", detail: "High priority" },
  { name: "CRM record created", detail: "Saved on second attempt", retry: true },
  { name: "Sales team notified", detail: "Email" },
  { name: "Follow-up scheduled", detail: "Thursday, 09:00" },
];

/** A workflow run being monitored, including one step that fails and recovers. */
export function RunLog() {
  // Step 2 is the failed attempt, so every later row arrives one step later.
  const { ref, step } = useStepLoop(9, 950);
  return (
    <div ref={ref} aria-hidden="true" className="w-full rounded-xl border border-white/10 bg-ink-950/80 p-2 sm:p-3">
      <div className="flex items-center justify-between px-3 pt-2 pb-3 text-[0.9rem]">
        <span className="font-semibold text-mist-50">Lead intake workflow</span>
        <span className={`transition-colors duration-500 ${step >= 6 ? "text-cyan-400" : "text-mist-400"}`}>
          {step >= 6 ? "Completed" : "Running"}
        </span>
      </div>
      <ol className="space-y-1.5">
        {RUNS.map((run, index) => {
          const startsAt = index > 2 ? index + 1 : index;
          const shown = step >= startsAt;
          const retrying = Boolean(run.retry) && step === startsAt;
          return (
            <li
              key={run.name}
              className={`flex items-center gap-3.5 rounded-lg px-3 py-3 transition-[opacity,transform,background-color] duration-500 ease-settle ${
                shown ? "translate-y-0 bg-ink-800 opacity-100" : "translate-y-2 bg-ink-800/0 opacity-25"
              }`}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                  retrying
                    ? "bg-danger-300 text-ink-950"
                    : shown
                      ? "bg-electric-500 text-white"
                      : "bg-ink-700 text-transparent"
                }`}
              >
                {retrying ? (
                  <RotateCw className="size-4 animate-spin" strokeWidth={2.5} />
                ) : (
                  <Check className="size-4" strokeWidth={3} />
                )}
              </span>
              <span className="min-w-0 flex-1 leading-snug">
                <span className="block text-[0.98rem] font-medium text-mist-50">{run.name}</span>
                <span className={`block text-[0.88rem] ${retrying ? "text-danger-300" : "text-mist-300"}`}>
                  {retrying ? "Timed out, trying again" : run.detail}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
