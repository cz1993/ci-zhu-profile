import type { ReactNode } from "react";
import { MirrorArcPreview } from "./mirrorarc-preview";
import { MetricGraphPreview } from "./metricgraph-preview";
import { VcrsPreview } from "./vcrs-preview";
import { VibeRollPreview } from "./viberoll-preview";
import type { workAreas } from "@/content/connections";
import { caseStudies, type projects } from "@/content/site";

// The work diagrams share a coordinate system and inherit the section's ink.
function Drawing({ title, children }: { title: string; children: ReactNode }) {
  return (
    <svg
      className="drawing"
      viewBox="0 0 360 180"
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="register" d="M2 8h12M8 2v12M346 8h12M352 2v12M2 172h12M8 166v12M346 172h12M352 166v12" />
      {children}
    </svg>
  );
}

function Caption({ x, y = 165, children }: { x: number; y?: number; children: ReactNode }) {
  return (
    <text x={x} y={y} fill="var(--muted)" stroke="none" textAnchor="middle">
      {children}
    </text>
  );
}

function Flow({ d }: { d: string }) {
  return (
    <>
      <path d={d} className="wire" />
      <path d={d} className="signal" pathLength="100" />
    </>
  );
}

function Layer({ y, index }: { y: number; index: number }) {
  return (
    <g transform={`translate(180 ${y})`}>
      <g className="lift" data-layer={index}>
        <path className="paper" d="M-56 0 0-26 56 0V9L0 35-56 9Z" />
        <path fill="currentColor" fillOpacity=".15" d="M-56 0 0-26 56 0 0 26Z" />
        <path fill="currentColor" fillOpacity=".65" d="M0 26 56 0V9L0 35Z" />
        {index === 2 ? (
          <path strokeWidth="2.5" d="m-24 0 16-7L8 0l16-7M-8-7 8-14M8 0-8 7l16 7" />
        ) : (
          <path
            opacity=".8"
            strokeWidth="1"
            d="m-38 0 38-18 38 18L0 18Zm13-6 38 18M-13-12 25 6M-25 6l38-18M-13 12 25-6"
          />
        )}
      </g>
    </g>
  );
}

function PlatformDiagram() {
  return (
    <Drawing title="Metadata-driven pipelines bring 20+ sources into a shared model for reporting.">
      <Flow d="M57 43H73Q82 43 82 52V72Q82 81 91 81H125M57 81H125M57 119H73Q82 119 82 110V91Q82 81 91 81H125" />
      <Flow d="M235 81H268Q275 81 275 74V60H300M235 81H268Q275 81 275 88V106H300" />
      <g className="paper">
        {[43, 81, 119].map((y) => (
          <g key={y} transform={`translate(45 ${y})`}>
            <path d="M-13-8v16a13 4 0 0 0 26 0V-8" />
            <ellipse rx="13" ry="4" cy="-8" />
            <path d="M-13 0a13 4 0 0 0 26 0" />
          </g>
        ))}
        {[60, 106].map((y) => (
          <Dashboard y={y} x={311} key={y} />
        ))}
      </g>
      {[100, 76, 52].map((y, i) => (
        <Layer y={y} index={i} key={y} />
      ))}
      <Caption x={54}>20+ sources</Caption>
      <Caption x={180}>Shared model</Caption>
      <Caption x={305}>Dashboards</Caption>
    </Drawing>
  );
}

// The percentages come from the same held-out evaluation as the full case.
const backtest = caseStudies.find((item) => item.id === "map-intelligence")!.comparison;
function ReviewDiagram() {
  return (
    <Drawing
      title={backtest.caption + ". " + backtest.rows.map((r) => r.label + " " + r.percent + "%").join(". ")}
    >
      {backtest.rows.map(({ label, percent }, i) => {
        const x = i ? 263 : 97;
        return (
          <g key={label} data-share={percent}>
            <Caption x={x} y={26}>
              {i ? "Risk ranking" : "Random selection"}
            </Caption>
            <g transform={`translate(${x - 40.5} 43)`} stroke="none">
              <rect height="90" width="90" x="-4.5" y="-4.5" fill="url(#review-dots)" />
              <g className="fill-share" fill="currentColor">
                {Array.from({ length: percent }, (_, j) => (
                  <circle key={j} cx={9 * (j % 10)} cy={81 - 9 * Math.floor(j / 10)} r="3.45" />
                ))}
              </g>
            </g>
            <text x={x} y="159" fill="currentColor" stroke="none" textAnchor="middle" className="share-value">
              {percent}%
            </text>
          </g>
        );
      })}
      <defs>
        <pattern id="review-dots" width="9" height="9" x="-4.5" y="-4.5" patternUnits="userSpaceOnUse">
          <circle cx="4.5" cy="4.5" r="3" fill="currentColor" opacity=".18" stroke="none" />
        </pattern>
      </defs>
      <path d="M162 82h36m-7-7 7 7-7 7" />
    </Drawing>
  );
}

function AgentDiagram() {
  return (
    <Drawing title="A brief defines the work. Eight agents work on scoped tasks, with independent review of the changes.">
      {[0, 1, 2, 3].map((i) => {
        const y = 28 + i * 35;
        return (
          <g key={y}>
            <Flow d={`M64 80C97 80 101 ${y} 139 ${y}M198 ${y}H224C259 ${y} 256 80 294 80`} />
            <path className="wire" d={`M139 ${y}H198`} />
            {[144, 205].map((x) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <g className="agent-unit">
                  <rect x="-14" y="-11" width="28" height="22" rx="5" className="paper" />
                  <path d="M-14 0h-3m31 0h3M0-11v-3" />
                  <path d="M-5-2V2M5-2V2" strokeWidth="3" />
                </g>
              </g>
            ))}
          </g>
        );
      })}
      <Document x={46} y={80} />
      <Review x={310} y={80} />
      <Caption x={46}>Brief</Caption>
      <Caption x={175}>8 agents</Caption>
      <Caption x={303}>Review</Caption>
    </Drawing>
  );
}

export function WorkDrawing({ area }: { area: (typeof workAreas)[number]["id"] }) {
  if (area === "platforms") return <PlatformDiagram />;
  if (area === "decisions") return <ReviewDiagram />;
  return <AgentDiagram />;
}

function Document({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="paper">
      <path d="M-16-21H5L16-10V21H-16Z" />
      <path d="M5-21v11h11M-9-4H8M-9 2H8M-9 8H0" />
    </g>
  );
}

function Dashboard({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="paper">
      <rect x="-21" y="-15" width="42" height="30" rx="3" />
      <path d="M-21-8h42m-35 1V-8" />
      <path strokeWidth="3.5" d="M-12 8V4M-4 8V0M4 8V3M12 8V-3" />
    </g>
  );
}

function Review({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="paper" d="M0-25C7-19 13-17 21-16V0C21 13 9 22 0 26-9 22-21 13-21 0V-16C-13-17-7-19 0-25Z" />
      <path className="checkmark" pathLength="1" strokeWidth="3" d="m-9 0 6 6L10-8" />
    </g>
  );
}

export function ProjectDrawing({ project }: { project: (typeof projects)[number]["id"] }) {
  if (project === "mirrorarc") return <MirrorArcPreview />;
  if (project === "metricgraph") return <MetricGraphPreview />;
  if (project === "viberoll") return <VibeRollPreview />;
  return <VcrsPreview />;
}
