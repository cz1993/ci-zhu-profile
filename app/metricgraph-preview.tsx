import { ProjectPreview } from "./project-preview";
import "./metricgraph-preview.css";

const steps = [
  { label: "KPI", icon: <g stroke="currentColor" fill="none" strokeWidth="1.6"><circle cx="8" cy="8" r="6.6" /><circle cx="8" cy="8" r="3" /></g> },
  { label: "Measure", icon: <path d="M3 1h11v3h-2V3H6l5 5-5 5h6v-1h2v3H3v-2l5-5-5-5Z" /> },
  { label: "Reports", icon: <path d="M1 7h3v8H1zm5-6h3v14H6zm5 3h3v11h-3Z" /> },
];

function Platform({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinejoin="round">
      <path d="M-46 0 0-23 46 0V11L0 34-46 11Z" fill="#031437" stroke="#4078ff" />
      <path d="M-46 6 0 29 46 6" stroke="currentColor" strokeWidth="2" fill="none" />
      <path d="M-46 0 0-23 46 0 0 23Z" fill="url(#mg-steel)" stroke="#a9dfff" />
      <path d="M-39 0 0-19.5 39 0 0 19.5Z" fill="#0b204a" stroke="currentColor" strokeWidth=".8" />
      <ellipse rx="28" ry="13" fill="url(#mg-pool)" />
    </g>
  );
}

function MeasureCube() {
  return (
    <g transform="translate(196 62)" strokeLinejoin="round">
      <g className="mg-cube">
        <path d="M-45-17 0-40 45-17V29L0 52-45 29Z" fill="#286fff" filter="url(#mg-blur)" />
        <path fill="url(#mg-side)" stroke="#62cdff" d="M0 6 45-17V29L0 52Z" />
        <path fill="url(#mg-front)" stroke="#6ecfff" d="M-45-17 0 6V52L-45 29Z" />
        <path fill="url(#mg-lid)" stroke="#c3fcff" d="M-45-17 0-40 45-17 0 6Z" />
        <path fill="#113caa" stroke="#8adfff" strokeWidth=".7" d="M-37-17 0-36 37-17 0 2Z" />
        <g transform="matrix(.88 .45 -.88 .45 0 -17)">
          <path fill="#f5fdff" d="M-16 11-7-10h7L-9 11Zm11 0 9-21h7L2 11Z" />
          <path fill="#58f7ff" d="m6 11 5-10 5 10Z" />
        </g>
        <g transform="matrix(1 .51 0 1 -45 -17)">
          <path fill="none" stroke="#89c8ff" opacity=".65" d="M4 4h37v38H4Z" />
          <path fill="#fff" d="M12 10h21v6h-4v-2H18l9 9-9 9h11v-2h4v6H12v-4l9-9-9-9Z" />
        </g>
        <g transform="matrix(1 -.51 0 1 0 6)" fill="#96faff">
          {Array.from({ length: 4 }, (_, i) => (
            <path key={i} d={`M7 ${8 + 8 * i}h5v4H7Z m9 0h21v4H16Z`} opacity={i === 2 ? 1 : .48} />
          ))}
          <path className="mg-scan" d="M2 4h41v2H2Z" />
        </g>
        <path d="M-45-17 0 6 45-17M0 6v46" stroke="#eeffff" strokeWidth="1.3" fill="none" />
      </g>
    </g>
  );
}

function Reports() {
  return (
    <g>
      <Platform x={321} y={71} />
      {[20, 39, 30, 53].map((height, i) => (
        <g key={i} transform={`translate(${299 + 14 * i} ${65 + 6 * i})`}>
          <g className="mg-bar" style={{ animationDelay: `${i * .12}s` }}>
            <path d={`M-6 0v-${height}l6-3 6 3v${height}l-6 3Z`} fill="url(#mg-bar)" />
            <path d={`M0 3v-${height}l6-3v${height}Z`} fill="#0436bb" opacity=".65" />
            <path d={`M-6 -${height}l6-3 6 3-6 3Z`} fill="#daffff" />
          </g>
        </g>
      ))}
      <Platform x={314} y={152} />
      <g transform="translate(314 138) scale(1 .53)" fill="none" strokeWidth="16">
        <circle cy="11" r="22" stroke="#5140d9" />
        <g className="mg-donut">
          <circle r="22" stroke="#bda9ff" />
          <circle r="22" stroke="#2ef6df" strokeDasharray="58 82" strokeDashoffset="-52" />
          <circle r="22" stroke="#598fff" strokeDasharray="45 95" />
          <circle r="30" stroke="#ddfaff" strokeWidth=".9" />
        </g>
      </g>
    </g>
  );
}

export function MetricGraphPreview() {
  return (
    <ProjectPreview name="MetricGraph" steps={steps}>
      <svg className="drawing" role="img" viewBox="0 0 400 200"
        aria-label="MetricGraph traces a KPI from its definition through a calculated measure to two affected reports.">
        <defs>
          <radialGradient id="mg-space" cx=".5" cy=".4" r=".73">
            <stop stopColor="#1941a4" /><stop offset=".52" stopColor="#0a2265" /><stop offset="1" stopColor="#020c28" />
          </radialGradient>
          <pattern id="mg-grid" width="42" height="21" patternUnits="userSpaceOnUse">
            <path d="M0 0 42 21M0 21 42 0" stroke="#6294fa" strokeWidth=".55" opacity=".32" />
            <circle cx="21" cy="10.5" r=".85" fill="#60c9ff" opacity=".52" />
          </pattern>
          <linearGradient id="mg-steel" x2=".9" y2=".7">
            <stop stopColor="#2458bd" /><stop offset="1" stopColor="#111b5b" />
          </linearGradient>
          <radialGradient id="mg-pool"><stop stopColor="#3acaff" /><stop offset="1" stopColor="#2141bd" stopOpacity="0" /></radialGradient>
          <linearGradient id="mg-front" x2="0" y2="1"><stop stopColor="#428fff" /><stop offset="1" stopColor="#182db5" /></linearGradient>
          <linearGradient id="mg-side" x2="1" y2="1"><stop stopColor="#0646ba" /><stop offset="1" stopColor="#190f76" /></linearGradient>
          <linearGradient id="mg-lid" x2="1" y2="1"><stop stopColor="#95ffff" /><stop offset="1" stopColor="#2983ff" /></linearGradient>
          <linearGradient id="mg-bar" x2="0" y2="1"><stop stopColor="#85ffff" /><stop offset=".5" stopColor="#16cfff" /><stop offset="1" stopColor="#2165ff" /></linearGradient>
          <filter id="mg-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter>
        </defs>
        <rect width="400" height="200" fill="url(#mg-space)" />
        <rect width="400" height="200" fill="url(#mg-grid)" />
        <g fill="none" stroke="#407cf7" strokeWidth=".8" opacity=".68">
          <path d="M-5 75 81 32 111 47 144 30M63 0 119 28 178-2M4 150 32 136 79 160 142 129M80 205 133 178 173 198M180 205 237 176 283 199M232 0 272 20 318-3M408 59 345 91 380 109 366 116 412 139M291 186 258 169 286 155" />
          {[[81, 32], [144, 30], [32, 136], [133, 178], [237, 176], [272, 20], [380, 109]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3" fill="#1f4ebe" stroke="#81c9ff" />
          ))}
        </g>
        {["M68 107 114 84 184 119", "M215 114 266 88 266 65 307 45 330 57", "M212 129 264 155 287 143 314 156"].map((d, i) => (
          <g key={d} fill="none" strokeLinejoin="round" strokeLinecap="round">
            <path d={d} stroke="#368fff" strokeWidth="6" opacity=".38" />
            <path d={d} stroke="#77ceff" strokeWidth="1.3" />
            <path d={d} stroke="#dbffff" className={i ? "mg-output" : "mg-input"} strokeWidth="3.3" pathLength="1" />
          </g>
        ))}
        <g color="#59ffe8">
          <Platform x={68} y={111} />
          <g transform="translate(68 83) skewY(-14)">
            <circle r="26" fill="#1cdace" filter="url(#mg-blur)" />
            <circle cx="-5" cy="2" r="26" fill="#08798e" />
            <circle r="26" fill="#062a54" stroke="#acfff8" strokeWidth="2" />
            <circle r="19" fill="none" stroke="#38e0d6" strokeWidth="5" />
            <circle className="mg-kpi" r="9" fill="#52f3e7" />
            <path fill="none" stroke="#0c4c75" strokeWidth="5" strokeLinecap="round" d="M0 1 24-19" />
            <path fill="none" stroke="#fff1ad" strokeWidth="3" strokeLinecap="round" d="M0 0 24-20" />
            <path fill="#ffda73" d="M17-14v-8l11-8-1 8 8 1-11 8Z" />
          </g>
        </g>
        <g color="#51cfff"><Platform x={196} y={118} scale={1.48} /></g>
        <MeasureCube />
        <g color="#ac99ff"><Reports /></g>
      </svg>
    </ProjectPreview>
  );
}
