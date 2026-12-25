import { ProjectPreview } from "./project-preview";
import "./viberoll-preview.css";

const steps = [
  {
    label: "Prompt", x: 118, y: 68, ink: "#90e6ff",
    icon: <path d="M1 2h3v2h2v2h2v3H6v2H4v2H1v-3h2V8h2V7H3V5H1ZM8 11h7v2H8Z" />,
  },
  {
    label: "Verify", x: 200, y: 39, ink: "#77ffbf",
    icon: <path d="M1 7h3v2h2V7h2V5h2V3h2V1h3v4h-2v2h-2v2H9v2H7v2H4v-2H2V9H1Z" />,
  },
  {
    label: "Discover", x: 278, y: 76, ink: "#ffda61",
    icon: <>
      <path d="M3 2h10v2h2v2h1v2h-2v2h-2v2h-2v2H9v1H7v-1H6v-2H4v-2H2V8H0V6h1V4h2Z" />
      <path fill="#fff" opacity=".86" d="M4 3h3v2H5v2H2V5h2Z" />
      <path fill="#582735" opacity=".5" d="M6 7h9v1h-2v2h-2v2H9v2H8v-3H7V9H6Z" />
    </>,
  },
];

// Each strip holds the game's native pixel poses in one horizontal row.
function Sprite({ name, frames, x, y, width, height }: {
  name: string; frames: number; x: number; y: number; width: number; height: number;
}) {
  return (
    <svg x={x} y={y} width={width} height={height} overflow="hidden">
      <image href={`/viberoll-preview/${name}.png`} width={width * frames} height={height}
        className={name} style={{ animationTimingFunction: `steps(${frames})` }} />
    </svg>
  );
}

export function VibeRollPreview() {
  return (
    <ProjectPreview name="VibeRoll" steps={steps}>
      <img src="/viberoll/art/valley.webp" alt="" loading="lazy" width="1586" height="992" />
      <svg className="drawing" viewBox="0 0 400 200" role="img"
        aria-label="VibeRoll shows a traveller and fox beside a campfire. A prompt passes verification and reveals a discovery on the island.">
        <g fill="#fffbcd" opacity=".8">
          {[[74, 19], [154, 31], [236, 15], [298, 38]].map(([x, y], i) => (
            <path key={x} className="glint" d={`M${x} ${y - 5}l1 4 3 1-3 1-1 4-1-4-3-1 3-1Z`}
              style={{ animationDelay: `-${i * .7}s` }} />
          ))}
        </g>
        <g fill="#150b35" opacity=".65">
          <ellipse cx="117" cy="159" rx="43" ry="6" />
          <ellipse cx="290" cy="160" rx="34" ry="5" />
        </g>
        <Sprite name="campfire" frames={16} x={123} y={35} width={154} height={133} />
        <Sprite name="traveller" frames={8} x={74} y={92} width={88} height={72} />
        <Sprite name="fox" frames={12} x={259} y={106} width={66} height={58} />
        {steps.map(({ label, x, y, icon, ink }, i) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <g className="vibe-cue" style={{ animationDelay: `${i * 2}s` }}>
              <path fill="#100f33" stroke={ink} strokeWidth="2" d="M-14-14h28v3h3v21h-3v3H4v3H1v3h-3v-3h-3v-3h-9v-3h-3v-21h3Z" />
              <g fill={ink} transform="translate(-10 -10) scale(1.25)">{icon}</g>
            </g>
          </g>
        ))}
      </svg>
    </ProjectPreview>
  );
}
