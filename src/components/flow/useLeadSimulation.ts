import { useInView } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../../lib/hooks";

export type SampleLead = {
  button: string;
  interest: string;
  timeline: string;
  score: number;
  priority: "High" | "Medium" | "Low";
  reason: string;
  route: "alert" | "followUp";
  followUp: string;
};

/** Sample data for the hero demonstration. These are not real customers. */
export const SAMPLE_LEADS: SampleLead[] = [
  {
    button: "Ready to buy",
    interest: "4-bed villa, Dubai Hills",
    timeline: "Viewing this week",
    score: 92,
    priority: "High",
    reason: "Clear budget, wants a viewing",
    route: "alert",
    followUp: "Not needed yet",
  },
  {
    button: "Comparing",
    interest: "Apartment, Kololo",
    timeline: "Next 3 months",
    score: 64,
    priority: "Medium",
    reason: "Interested, comparing areas",
    route: "followUp",
    followUp: "In 2 days",
  },
  {
    button: "Just browsing",
    interest: "Land, Entebbe Road",
    timeline: "No date yet",
    score: 31,
    priority: "Low",
    reason: "Early research, no budget",
    route: "followUp",
    followUp: "In 14 days",
  },
];

/** What has happened so far at each step of the run. */
export const STEP = { form: 0, sent: 1, webhook: 2, scoring: 3, routed: 4, delivered: 5, done: 6 };

const SCHEDULE: [step: number, at: number][] = [
  [STEP.sent, 1300],
  [STEP.webhook, 1950],
  [STEP.scoring, 2600],
  [STEP.routed, 4000],
  [STEP.delivered, 4750],
  [STEP.done, 5400],
];
const NEXT_LEAD_AT = 9200;

export function useLeadSimulation() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.2 });
  const reduced = usePrefersReducedMotion();
  const [run, setRun] = useState({ lead: 0, id: 0 });
  const [step, setStep] = useState(STEP.form);

  useEffect(() => {
    if (reduced) {
      setStep(STEP.done);
      return;
    }
    if (!visible) return;

    setStep(STEP.form);
    const timers = SCHEDULE.map(([value, at]) => setTimeout(() => setStep(value), at));
    timers.push(
      setTimeout(
        () => setRun(({ lead, id }) => ({ lead: (lead + 1) % SAMPLE_LEADS.length, id: id + 1 })),
        NEXT_LEAD_AT,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [run, visible, reduced]);

  const send = useCallback((lead: number) => setRun(({ id }) => ({ lead, id: id + 1 })), []);

  return { ref, step, leadIndex: run.lead, runId: run.id, send };
}
