import type { ReactNode } from "react";
import type { workAreas } from "@/content/connections";
import { caseStudies, type projects } from "@/content/site";

// All the drawings share a coordinate system and inherit the section's ink.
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

function Provenance() {
  return (
    <Drawing title="MirrorArc links an original file to Markdown and derived notes.">
      <Flow d="M58 77H159M201 77H254Q267 77 267 64V52Q267 39 280 39H302M201 77H254Q267 77 267 90V102Q267 115 280 115H302" />
      <path d="M310 18Q180-6 43 52" strokeDasharray="3 5" opacity=".56" />
      <path d="M48 43 43 52 53 54" />
      <Document x={44} y={77} />
      <path d="M164 56h32l13 21-13 21h-32l-13-21Z" className="paper" />
      <path d="M165 84V69l7 9 7-9v15m10-14v14m-5-5 5 5 5-5" strokeWidth="2.3" />
      <Document x={310} y={39} />
      <Document x={310} y={115} />
      <Caption x={44}>Source</Caption>
      <Caption x={180}>Markdown</Caption>
      <Caption x={310}>Notes</Caption>
    </Drawing>
  );
}

function Dependencies() {
  return (
    <Drawing title="MetricGraph traces a KPI definition to its calculation and the reports that use it.">
      <Flow d="M68 78H153M200 78H243Q255 78 255 66V41Q255 29 267 29H291M200 78H291M200 78H243Q255 78 255 90V115Q255 127 267 127H291" />
      <g className="paper">
        <circle cx="51" cy="78" r="25" />
        <path d="M40 88 54 63Q57 60 60 66L50 82M40 88H62" />
        <rect x="154" y="54" width="48" height="48" rx="8" />
        <path d="M185 67h-15l10 11-10 11h15" strokeWidth="2.6" />
      </g>
      {[29, 78, 127].map((y) => (
        <Dashboard x={311} y={y} key={y} />
      ))}
      <Caption x={52}>Definition</Caption>
      <Caption x={178}>Calculation</Caption>
      <Caption x={310}>Reports</Caption>
    </Drawing>
  );
}

function IndependentReview() {
  return (
    <Drawing title="The author develops and tests a change on a branch. An independent reviewer checks it before integration.">
      <path d="M25 50H335" opacity=".38" strokeDasharray="4 5" />
      <Flow d="M45 50H56Q79 50 79 73V80Q79 106 104 106H245Q272 106 272 79V76Q272 50 298 50H321" />
      {[45, 314].map((x) => (
        <circle key={x} cx={x} cy="50" r="9" className="paper" />
      ))}
      <rect className="paper" x="87" y="85" width="54" height="42" rx="6" />
      <path d="m105 100-7 6 7 6m18-12 7 6-7 6m-6-9-6 18" strokeWidth="2.3" />
      <Review x={222} y={106} />
      <Caption x={48} y={31}>
        Task
      </Caption>
      <Caption x={114}>Author</Caption>
      <Caption x={222}>Review</Caption>
      <Caption x={308} y={31}>
        Integrate
      </Caption>
    </Drawing>
  );
}

function IslandDiscovery() {
  return (
    <Drawing title="VibeRoll sends a prompt through a verifier. A discovery lights up the island.">
      <Flow d="M78 80H112Q122 80 122 70V54Q122 44 132 44H144Q155 44 155 55V80H161M78 80H161M78 80H112Q122 80 122 90V106Q122 116 132 116H144Q155 116 155 105V80M201 80H277" />
      <rect x="19" y="58" width="60" height="44" rx="6" className="paper" />
      <path strokeWidth="3" d="m34 73 8 7-8 7m16 0h13" />
      <Review x={181} y={80} />
      <g className="paper">
        <path d="M252 96 270 81H325L343 96 320 113H274Z" />
        <path d="M252 96v8l22 17h46l23-17v-8m-69 17v8m46-8v8" />
        <path d="M295 39v12h-7v10h-6v-5h-4v20h6v7h24v-6h7V60h-7V49h-6V39Z" />
      </g>
      <path fill="currentColor" d="M295 59v9h-5v9h5v6h7v-7h3v-9h-5v-8Z" />
      <path strokeWidth="3" d="m281 97 30-9m-30 0 30 9" />
      <path d="M283 37v-5m24-6v-4m13 25h5m-57-1h5" />
      <Caption x={49}>Prompt</Caption>
      <Caption x={181}>Verify</Caption>
      <Caption x={297}>Discover</Caption>
    </Drawing>
  );
}

export function ProjectDrawing({ project }: { project: (typeof projects)[number]["id"] }) {
  if (project === "mirrorarc") return <Provenance />;
  if (project === "metricgraph") return <Dependencies />;
  if (project === "viberoll") return <IslandDiscovery />;
  return <IndependentReview />;
}
