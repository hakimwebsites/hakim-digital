import { BellRing, BrainCircuit, CalendarClock, ListChecks, Mail, Split, Table2, Webhook, type LucideIcon } from "lucide-react";
import { useStepLoop } from "../../lib/hooks";
import { FlowNode, FlowStage, u, Wires } from "../flow/Flow";

type NodeSpec = { x: number; y: number; w?: number; icon: LucideIcon; label: string; at: number; branch?: number; labelAbove?: boolean };
type Drawing = {
  width: number;
  height: number;
  size: number;
  font: number;
  nodes: NodeSpec[];
  wires: { d: string; at: number; branch?: number }[];
  model: { x: number; y: number; d: string };
  branchLabels: { x: number; y: number; text: string }[];
};

const WIDE: Drawing = {
  width: 1200,
  height: 430,
  size: 84,
  font: 15,
  nodes: [
    { x: 40, y: 150, icon: Webhook, label: "New inquiry", at: 0 },
    { x: 216, y: 150, icon: ListChecks, label: "Check details", at: 1 },
    { x: 392, y: 150, w: 176, icon: BrainCircuit, label: "Qualify lead", at: 2 },
    { x: 660, y: 150, icon: Table2, label: "Save to Sheets", at: 3 },
    { x: 836, y: 150, icon: Split, label: "Priority", at: 4 },
    { x: 1060, y: 14, icon: BellRing, label: "Alert the agent", at: 5, branch: 0 },
    { x: 1060, y: 150, icon: Mail, label: "Send details", at: 5, branch: 1 },
    { x: 1060, y: 286, icon: CalendarClock, label: "Queue follow-up", at: 5, branch: 2 },
  ],
  wires: [
    { d: "M124 192H216", at: 1 },
    { d: "M300 192H392", at: 2 },
    { d: "M568 192H660", at: 3 },
    { d: "M744 192H836", at: 4 },
    { d: "M920 192C1000 192 980 56 1060 56", at: 5, branch: 0 },
    { d: "M920 192H1060", at: 5, branch: 1 },
    { d: "M920 192C1000 192 980 328 1060 328", at: 5, branch: 2 },
  ],
  model: { x: 480, y: 340, d: "M480 234V312" },
  branchLabels: [
    { x: 940, y: 84, text: "High" },
    { x: 988, y: 167, text: "Medium" },
    { x: 940, y: 284, text: "Low" },
  ],
};

const NARROW: Drawing = {
  width: 360,
  height: 520,
  size: 64,
  font: 13,
  nodes: [
    { x: 20, y: 10, icon: Webhook, label: "New inquiry", at: 0 },
    { x: 148, y: 10, icon: ListChecks, label: "Check details", at: 1 },
    { x: 20, y: 146, w: 132, icon: BrainCircuit, label: "Qualify lead", at: 2 },
    { x: 276, y: 146, icon: Table2, label: "Save to Sheets", at: 3, labelAbove: true },
    { x: 122, y: 284, w: 116, icon: Split, label: "Priority", at: 4 },
    { x: 20, y: 420, icon: BellRing, label: "Alert agent", at: 5, branch: 0 },
    { x: 148, y: 420, icon: Mail, label: "Send details", at: 5, branch: 1 },
    { x: 276, y: 420, icon: CalendarClock, label: "Follow-up", at: 5, branch: 2 },
  ],
  wires: [
    { d: "M84 42H148", at: 1 },
    { d: "M212 42H320C338 42 338 108 320 108H102C84 108 84 118 84 146", at: 2 },
    { d: "M152 178H276", at: 3 },
    { d: "M308 210V240C308 262 296 268 276 268H200C184 268 180 272 180 284", at: 4 },
    { d: "M122 316H84C60 316 52 336 52 356V420", at: 5, branch: 0 },
    { d: "M180 348V420", at: 5, branch: 1 },
    { d: "M238 316H276C300 316 308 336 308 356V420", at: 5, branch: 2 },
  ],
  model: { x: 0, y: 0, d: "" },
  branchLabels: [
    { x: 58, y: 366, text: "High" },
    { x: 190, y: 366, text: "Medium" },
    { x: 270, y: 366, text: "Low" },
  ],
};

function Canvas({ drawing: D, step, branch, className }: { drawing: Drawing; step: number; branch: number; className: string }) {
  const active = (at: number, b?: number) => step >= at && (b === undefined || b === branch);
  return (
    <FlowStage width={D.width} height={D.height} className={className}>
      <Wires
        width={D.width}
        height={D.height}
        wires={D.wires.map((w) => ({ d: w.d, on: active(w.at, w.branch), pulse: active(w.at, w.branch) && step === w.at }))}
      />
      {D.model.d && (
        <>
          <svg viewBox={`0 0 ${D.width} ${D.height}`} className="absolute inset-0 size-full" fill="none">
            <path d={D.model.d} stroke="#8b9abf" strokeOpacity=".6" strokeWidth="2" strokeDasharray="5 6" />
          </svg>
          <span
            className="absolute grid place-items-center rounded-full border border-dashed border-mist-400/60 bg-ink-900 text-mist-200"
            style={{ left: u(D.model.x - 62), top: u(D.model.y - 28), width: u(124), height: u(46), fontSize: u(14) }}
          >
            AI model
          </span>
        </>
      )}
      {D.branchLabels.map(({ x, y, text }, i) => (
        <span
          key={text}
          className={`absolute transition-colors duration-500 ${active(5, i) ? "text-cyan-400" : "text-mist-400"}`}
          style={{ left: u(x), top: u(y), fontSize: u(D.font - 1) }}
        >
          {text}
        </span>
      ))}
      {D.nodes.map(({ x, y, w = D.size, icon: Icon, label, at, branch: b, labelAbove }) => {
        const lit = active(at, b);
        return (
          <div key={label}>
            <FlowNode
              x={x}
              y={y}
              w={w}
              h={D.size}
              lit={lit}
              className="flex items-center justify-center border border-white/15 bg-ink-800"
              style={at === 0 ? { borderRadius: `${u(D.size / 2.4)} ${u(14)} ${u(14)} ${u(D.size / 2.4)}` } : undefined}
            >
              <Icon
                style={{ width: u(D.size * 0.38), height: u(D.size * 0.38) }}
                className={`transition-colors duration-500 ${lit ? "text-cyan-400" : "text-mist-300"}`}
                strokeWidth={1.7}
              />
              {w > D.size && (
                <span className="font-medium text-mist-50" style={{ fontSize: u(D.font), marginLeft: u(9) }}>
                  {label}
                </span>
              )}
            </FlowNode>
            {w === D.size && (
              <span
                className="absolute text-center leading-tight font-medium text-mist-200"
                style={{ left: u(x - 40), top: u(labelAbove ? y - D.font - 9 : y + D.size + 9), width: u(w + 80), fontSize: u(D.font) }}
              >
                {label}
              </span>
            )}
          </div>
        );
      })}
    </FlowStage>
  );
}

/** Portfolio illustration for the lead management workflow. */
export function LeadWorkflow() {
  const { ref, step, round } = useStepLoop(9, 800);
  const shared = { step: Math.min(step, 5), branch: round % 3 };
  return (
    <div
      ref={ref}
      className="bg-[radial-gradient(rgb(150_180_255/0.13)_1px,transparent_1px)] [background-size:22px_22px] px-5 pt-9 pb-7 sm:px-10 sm:pt-12"
    >
      <Canvas {...shared} drawing={WIDE} className="hidden md:block" />
      <Canvas {...shared} drawing={NARROW} className="mx-auto max-w-[26rem] md:hidden" />
    </div>
  );
}
