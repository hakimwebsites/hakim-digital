import { animate } from "framer-motion";
import {
  BellRing,
  CalendarClock,
  Check,
  Gauge,
  Split,
  Table2,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import villa from "../../assets/photos/villa-640.webp";
import { usePrefersReducedMotion } from "../../lib/hooks";
import { FlowNode, FlowStage, u, Wires } from "./Flow";
import { SAMPLE_LEADS, STEP, useLeadSimulation, type SampleLead } from "./useLeadSimulation";

type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  width: number;
  height: number;
  site: Box;
  hook: Box;
  score: Box;
  router: Box;
  outputs: [Box, Box, Box];
  wires: { siteHook: string; hookScore: string; scoreRouter: string; outputs: [string, string, string] };
};

const WIDE: Layout = {
  width: 700,
  height: 600,
  site: { x: 0, y: 20, w: 268, h: 312 },
  hook: { x: 334, y: 92, w: 76, h: 76 },
  score: { x: 470, y: 20, w: 230, h: 220 },
  router: { x: 547, y: 316, w: 76, h: 76 },
  outputs: [
    { x: 0, y: 484, w: 218, h: 100 },
    { x: 241, y: 484, w: 218, h: 100 },
    { x: 482, y: 484, w: 218, h: 100 },
  ],
  wires: {
    siteHook: "M268 130H334",
    hookScore: "M410 130H470",
    scoreRouter: "M585 240V316",
    outputs: [
      "M547 354H180C126 354 109 392 109 430V484",
      "M547 354H420C368 354 350 392 350 430V484",
      "M585 392V484",
    ],
  },
};

const NARROW: Layout = {
  width: 360,
  height: 566,
  site: { x: 0, y: 0, w: 236, h: 262 },
  hook: { x: 284, y: 60, w: 64, h: 64 },
  score: { x: 150, y: 296, w: 210, h: 158 },
  router: { x: 10, y: 334, w: 64, h: 64 },
  outputs: [
    { x: 0, y: 484, w: 112, h: 82 },
    { x: 124, y: 484, w: 112, h: 82 },
    { x: 248, y: 484, w: 112, h: 82 },
  ],
  wires: {
    siteHook: "M236 92H284",
    hookScore: "M316 124V296",
    scoreRouter: "M150 366H74",
    outputs: [
      "M42 398V484",
      "M42 398V436C42 460 60 468 90 468H150C172 468 180 472 180 484",
      "M42 398V436C42 460 60 468 90 468H274C296 468 304 472 304 484",
    ],
  },
};

const card = "glass flex flex-col";

function ScoreNumber({ value, active, runId }: { value: number; active: boolean; runId: number }) {
  const reduced = usePrefersReducedMotion();
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!active) return setShown(0);
    if (reduced) return setShown(value);
    const controls = animate(0, value, {
      duration: 1.1,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setShown(Math.round(v)),
    });
    return () => controls.stop();
  }, [active, value, runId, reduced]);
  return <>{shown}</>;
}

function SmallNode({
  box,
  icon: Icon,
  label,
  lit,
  labelBeside = false,
}: {
  box: Box;
  icon: LucideIcon;
  label: string;
  lit: boolean;
  labelBeside?: boolean;
}) {
  const labelPosition = labelBeside
    ? { left: u(box.x + box.w + 13), top: u(box.y + box.h / 2 - 8), width: u(64) }
    : { left: u(box.x - 30), top: u(box.y - 24), width: u(box.w + 60) };
  return (
    <>
      <FlowNode {...box} lit={lit} className="glass grid place-items-center">
        <Icon
          style={{ width: u(28), height: u(28) }}
          className={`transition-colors duration-500 ${lit ? "text-cyan-400" : "text-mist-300"}`}
          strokeWidth={1.75}
        />
      </FlowNode>
      <span
        className={`absolute leading-tight font-medium text-mist-200 ${labelBeside ? "" : "text-center"}`}
        style={{ ...labelPosition, fontSize: u(13) }}
      >
        {label}
      </span>
    </>
  );
}

function OutputNode({
  box,
  icon: Icon,
  title,
  detail,
  lit,
  compact,
}: {
  box: Box;
  icon: LucideIcon;
  title: string;
  detail: string;
  lit: boolean;
  compact: boolean;
}) {
  return (
    <FlowNode {...box} lit={lit} className={`${card} justify-between`} style={{ padding: u(compact ? 10 : 15) }}>
      <span className="flex items-center justify-between">
        <Icon
          style={{ width: u(compact ? 18 : 22), height: u(compact ? 18 : 22) }}
          className={`transition-colors duration-500 ${lit ? "text-cyan-400" : "text-mist-400"}`}
          strokeWidth={1.75}
        />
        <span
          className={`grid place-items-center rounded-full bg-electric-500 text-white transition-[opacity,scale] duration-300 ${lit ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
          style={{ width: u(18), height: u(18) }}
        >
          <Check style={{ width: u(11), height: u(11) }} strokeWidth={3.5} />
        </span>
      </span>
      <span className="leading-tight">
        <span className="block font-semibold text-mist-50" style={{ fontSize: u(compact ? 11.5 : 14.5) }}>
          {title}
        </span>
        <span
          className={`block transition-colors duration-500 ${lit ? "text-mist-200" : "text-mist-400"}`}
          style={{ fontSize: u(compact ? 10.5 : 13), marginTop: u(3) }}
        >
          {detail}
        </span>
      </span>
    </FlowNode>
  );
}

function SiteNode({ box, lead, step, compact }: { box: Box; lead: SampleLead; step: number; compact: boolean }) {
  const sent = step >= STEP.sent;
  const row = { fontSize: u(12.5), padding: `${u(7)} ${u(10)}` };
  return (
    <FlowNode {...box} lit className={`${card} overflow-hidden`}>
      <div className="relative shrink-0 overflow-hidden" style={{ height: u(compact ? 74 : 112) }}>
        <img src={villa} alt="" width={640} height={353} className="size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/25 to-transparent" />
        <span
          className="absolute font-semibold text-white"
          style={{ left: u(14), bottom: u(8), fontSize: u(15) }}
        >
          Your website
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between" style={{ padding: `${u(8)} ${u(14)} ${u(14)}` }}>
        {[
          ["Interested in", lead.interest],
          ["Timeline", lead.timeline],
        ].map(([label, value]) => (
          <div key={label}>
            <span className="block leading-none text-mist-300" style={{ fontSize: u(11.5), marginBottom: u(5) }}>
              {label}
            </span>
            <span
              key={value}
              className="panel-in block truncate rounded-[0.5em] border border-white/10 bg-ink-950/70 leading-tight text-mist-50"
              style={row}
            >
              {value}
            </span>
          </div>
        ))}
        <span
          className={`flex items-center justify-center gap-[0.5em] rounded-[0.6em] font-semibold text-white transition-colors duration-300 ${sent ? "bg-electric-600" : "bg-electric-500"}`}
          style={{ fontSize: u(13), padding: u(8) }}
        >
          {sent ? (
            <>
              <Check style={{ width: u(14), height: u(14) }} strokeWidth={3} /> Inquiry sent
            </>
          ) : (
            "Send inquiry"
          )}
        </span>
      </div>
    </FlowNode>
  );
}

function ScoreNode({
  box,
  lead,
  step,
  runId,
  compact,
}: {
  box: Box;
  lead: SampleLead;
  step: number;
  runId: number;
  compact: boolean;
}) {
  const scoring = step >= STEP.scoring;
  const scored = step >= STEP.routed;
  return (
    <FlowNode
      {...box}
      lit={scoring}
      className={`${card} justify-between`}
      style={{ padding: u(compact ? 13 : 18) }}
    >
      <span className="flex items-center font-semibold text-mist-50" style={{ gap: u(8), fontSize: u(14.5) }}>
        <Gauge style={{ width: u(20), height: u(20) }} className="text-cyan-400" strokeWidth={1.75} />
        AI qualification
      </span>
      <span
        className="block leading-none font-semibold text-mist-50 [font-stretch:120%]"
        style={{ fontSize: u(compact ? 40 : 62), letterSpacing: "-0.04em" }}
      >
        <ScoreNumber value={lead.score} active={scoring} runId={runId} />
        <span className="font-medium tracking-normal text-mist-400" style={{ fontSize: u(14), marginLeft: u(6) }}>
          / 100
        </span>
      </span>
      <span className="block overflow-hidden rounded-full bg-white/10" style={{ height: u(5) }}>
        <span
          className="block h-full origin-left rounded-full bg-linear-to-r from-electric-500 to-cyan-400 transition-transform duration-1000 ease-settle"
          style={{ transform: `scaleX(${scoring ? lead.score / 100 : 0})` }}
        />
      </span>
      <span
        className={`leading-snug transition-opacity duration-500 ${scored ? "opacity-100" : "opacity-0"}`}
        style={{ fontSize: u(12.5) }}
      >
        <span className="block font-semibold text-cyan-400">{lead.priority} priority</span>
        <span className="text-mist-300">{lead.reason}</span>
      </span>
    </FlowNode>
  );
}

function FlowDrawing({
  layout: L,
  lead,
  step,
  runId,
  compact,
  className,
}: {
  layout: Layout;
  lead: SampleLead;
  step: number;
  runId: number;
  compact: boolean;
  className: string;
}) {
  const routed = step >= STEP.routed;
  const delivered = step >= STEP.delivered;
  const live = step < STEP.done;
  const alert = lead.route === "alert";
  return (
    <FlowStage width={L.width} height={L.height} className={className}>
      <Wires
        width={L.width}
        height={L.height}
        wires={[
          { d: L.wires.siteHook, on: step >= STEP.sent, pulse: step === STEP.sent },
          { d: L.wires.hookScore, on: step >= STEP.webhook, pulse: step === STEP.webhook },
          { d: L.wires.scoreRouter, on: routed, pulse: routed && live },
          { d: L.wires.outputs[1], on: routed && alert, pulse: routed && alert && live },
          { d: L.wires.outputs[2], on: routed && !alert, pulse: routed && !alert && live },
          { d: L.wires.outputs[0], on: routed, pulse: routed && live },
        ]}
      />
      <SiteNode box={L.site} lead={lead} step={step} compact={compact} />
      <SmallNode box={L.hook} icon={Webhook} label="Webhook" lit={step >= STEP.webhook} />
      <ScoreNode box={L.score} lead={lead} step={step} runId={runId} compact={compact} />
      <SmallNode box={L.router} icon={Split} label="Route" lit={routed} labelBeside={!compact} />
      <OutputNode
        box={L.outputs[0]}
        icon={Table2}
        title="Google Sheets"
        detail={delivered ? "Row saved" : "Waiting"}
        lit={delivered}
        compact={compact}
      />
      <OutputNode
        box={L.outputs[1]}
        icon={BellRing}
        title="Sales alert"
        detail={delivered ? (alert ? "Email sent now" : "Skipped") : "Waiting"}
        lit={delivered && alert}
        compact={compact}
      />
      <OutputNode
        box={L.outputs[2]}
        icon={CalendarClock}
        title="Follow-up"
        detail={delivered ? lead.followUp : "Waiting"}
        lit={delivered && !alert}
        compact={compact}
      />
    </FlowStage>
  );
}

/** Interactive hero illustration: a sample lead moving through a workflow. */
export function LeadFlow() {
  const { ref, step, leadIndex, runId, send } = useLeadSimulation();
  const lead = SAMPLE_LEADS[leadIndex]!;
  const shared = { lead, step, runId };

  return (
    <div ref={ref}>
      <p className="sr-only">
        Simulated workflow: a website inquiry is received by a webhook, scored by AI, saved to Google
        Sheets and then routed to a sales alert or a scheduled follow-up, depending on its priority.
      </p>
      <div className="drift">
        <FlowDrawing {...shared} layout={WIDE} compact={false} className="hidden sm:block" />
        <FlowDrawing {...shared} layout={NARROW} compact className="sm:hidden" />
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-5">
        <span id="simulate-label" className="text-[0.95rem] text-mist-300">
          Send a sample lead:
        </span>
        <div role="group" aria-labelledby="simulate-label" className="flex flex-wrap gap-2">
          {SAMPLE_LEADS.map((sample, index) => (
            <button
              key={sample.button}
              type="button"
              aria-pressed={index === leadIndex}
              onClick={() => send(index)}
              className="min-h-10 rounded-full border border-mist-300/25 px-4 text-[0.9rem] font-medium text-mist-200 transition-colors hover:border-electric-400 hover:text-white aria-pressed:border-electric-500 aria-pressed:bg-electric-500/25 aria-pressed:text-white"
            >
              {sample.button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
