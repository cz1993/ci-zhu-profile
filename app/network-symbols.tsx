import type { nodeInfo } from "@/content/universe";

type Kind = ReturnType<typeof nodeInfo>["kind"];

// Contour lines follow the curved surface. The lower hemisphere reverses the ink.
function Sphere() {
  return (
    <symbol id="net-Knowledge" viewBox="0 0 64 64">
      <g transform="rotate(-24 32 32)" stroke="var(--ink)" fill="none" strokeWidth="1.45">
        <circle cx="32" cy="32" r="30" fill="var(--paper)" strokeWidth="2.8" />
        {[-36, -24, -12, 0, 12, 24, 36].map((x) => (
          <path key={x} d={`M32 2 C${32 + x} 3 ${32 + x} 61 32 62`} strokeWidth="1.1" />
        ))}
        <path d="M2 32A30 30 0 0 0 62 32Q32 50 2 32Z" fill="var(--ink)" />
        <path d="M13 9Q32 18 51 9M8 14Q32 27 56 14M5 20Q32 35 59 20M3 26Q32 43 61 26M2 32Q32 50 62 32" />
        <path
          d="M3 37Q32 55 61 37M4 42Q32 59 60 42M7 47Q32 63 57 47M11 52Q32 65 53 52"
          stroke="var(--paper)"
          strokeWidth="1.2"
        />
      </g>
    </symbol>
  );
}

function Cube() {
  return (
    <symbol id="net-Experience" viewBox="0 0 64 64">
      <g stroke="var(--cube)" strokeWidth="2" strokeLinejoin="round">
        <path d="M32 1 59 16 32 31 5 16Z" fill="var(--paper)" />
        <path d="M5 16 32 31V62L5 47Z" fill="var(--cube)" />
        <path d="M32 31 59 16V47L32 62Z" fill="var(--cube-side)" />
        <path d="M10 13 37 28M15 10 42 25M21 7 48 22M27 4 54 19" strokeWidth="2.2" />
        <g fill="none" stroke="var(--paper)" strokeWidth="1.25">
          <path d="M5 16 32 31 59 16M32 31V62" strokeWidth="1.7" />
          <path d="M5 22 32 37M5 28 32 43M5 34 32 49M5 40 32 55M5 46 32 61" />
          <path d="M37 28V59M43 25V56M49 22V53M55 19V50" opacity=".8" />
        </g>
      </g>
    </symbol>
  );
}

function Octahedron() {
  return (
    <symbol id="net-Outcome" viewBox="0 0 64 64">
      <g stroke="var(--facet-ink)" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M32 1 59 32 32 63 5 32Z" fill="var(--facet)" />
        <path d="M5 32 32 1 39 41Z" fill="var(--facet-lit)" />
        <path d="M32 1 59 32 39 41Z" fill="var(--facet-mid)" />
        <path d="M39 41 59 32 32 63Z" fill="var(--facet-shade)" />
        <g fill="none" strokeWidth=".88">
          <path d="M27 7 33 9M23 12 35 15M18 17 36 22M14 22 37 28M9 27 38 35" />
          <path d="M33 7 41 40M36 6 44 39M40 10 47 37M44 15 50 36M48 19 53 34M52 24 56 33" />
          <path d="M10 34 31 61M16 35 33 58M22 37 35 54M28 38 36 50M34 40 38 46" />
        </g>
      </g>
    </symbol>
  );
}

// All graph and legend instances reference the same scalable drawings.
export function NetworkSymbols() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <Sphere />
        <Cube />
        <Octahedron />
      </defs>
    </svg>
  );
}

export function NodeMark({ kind }: { kind: Kind }) {
  return (
    <svg className="node-mark" viewBox="0 0 64 64" aria-hidden="true">
      <use href={"#net-" + kind} />
    </svg>
  );
}

// The grid stays on the drawing plane while the graph rotates above it.
export function DrawingGuides() {
  return (
    <svg
      className="drawing-guides"
      viewBox="0 0 800 560"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
    >
      <path d="M80 6V554M240 6V554M560 6V554M720 6V554M16 56H784M16 168H784M16 392H784M16 504H784" />
      <path
        className="guides-axes"
        d="M4 280H796M400 4V556M80 56 720 504M80 504 720 56"
        strokeDasharray="10 4 2 4"
      />
      <path
        className="guides-marks"
        d="M6 16H26M16 6V26M774 16H794M784 6V26M6 544H26M16 534V554M774 544H794M784 534V554M387 280H413M400 267V293"
      />
      {[80, 240, 560, 720].map((x) =>
        [56, 168, 392, 504].map((y) => (
          <path key={x + "-" + y} d={`M${x - 3} ${y}h6m-3 -3v6`} className="guides-tick" />
        )),
      )}
    </svg>
  );
}
