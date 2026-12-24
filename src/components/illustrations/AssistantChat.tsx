import { CalendarCheck, FileChartColumn } from "lucide-react";
import { useStepLoop } from "../../lib/hooks";

const appear = (on: boolean) =>
  `transition-[opacity,transform] duration-500 ease-settle ${on ? "opacity-100" : "translate-y-2 opacity-0"}`;

/** An assistant answering a customer, then updating the business systems. */
export function AssistantChat() {
  const { ref, step } = useStepLoop(8, 1150);
  return (
    <div ref={ref} aria-hidden="true" className="flex h-[21rem] flex-col justify-end gap-3 text-[0.95rem] leading-snug sm:h-[23rem]">
      <p className="mr-10 w-fit rounded-2xl rounded-bl-md bg-ink-700 px-4 py-3 text-mist-50">
        Is the 2-bedroom apartment still available?
      </p>
      <p className={`ml-10 w-fit self-end rounded-2xl rounded-br-md bg-electric-600 px-4 py-3 text-white ${appear(step >= 1)}`}>
        Yes, it is. Would you like to book a viewing?
      </p>
      <p className={`mr-10 w-fit rounded-2xl rounded-bl-md bg-ink-700 px-4 py-3 text-mist-50 ${appear(step >= 2)}`}>
        Saturday morning, please.
      </p>
      <div className="mt-2 grid gap-2 border-t border-white/10 pt-4">
        {[
          { icon: CalendarCheck, text: "Viewing request added to the CRM", at: 3 },
          { icon: FileChartColumn, text: "Included in Monday's report", at: 4 },
        ].map(({ icon: Icon, text, at }) => (
          <span key={text} className={`flex items-center gap-3 text-mist-200 ${appear(step >= at)}`}>
            <Icon className="size-5 text-cyan-400" strokeWidth={1.75} />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
