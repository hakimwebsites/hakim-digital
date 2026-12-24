import type { CSSProperties, ReactNode } from "react";

/**
 * Building blocks for workflow drawings. Positions are given in drawing units
 * and scale with the container, so one drawing works at any width.
 */
export const u = (n: number) => `calc(var(--u) * ${n})`;

export function FlowStage({
  width,
  height,
  className = "",
  children,
}: {
  width: number;
  height: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flow ${className}`} aria-hidden="true">
      <div
        className="flow-stage"
        style={{ "--flow-w": width, "--flow-h": height } as CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}

export type WireSpec = { d: string; on: boolean; pulse?: boolean };

export function Wires({ width, height, wires }: { width: number; height: number; wires: WireSpec[] }) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="absolute inset-0 size-full overflow-visible"
      fill="none"
      strokeLinecap="round"
    >
      {wires.map(({ d, on, pulse = on }, i) => (
        <g key={i}>
          <path d={d} className="wire-base" strokeWidth={2} />
          <path d={d} className="wire-live" data-on={on} pathLength={1} stroke="#2f6bff" strokeWidth={2.5} />
          <path d={d} className="wire-pulse" data-on={pulse} pathLength={1} stroke="#48e1ff" strokeWidth={4} />
        </g>
      ))}
    </svg>
  );
}

export function FlowNode({
  x,
  y,
  w,
  h,
  lit = false,
  className = "",
  style,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  lit?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={`flow-node ${className}`}
      data-lit={lit}
      style={{
        left: u(x),
        top: u(y),
        width: u(w),
        height: h === undefined ? undefined : u(h),
        borderRadius: u(14),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
