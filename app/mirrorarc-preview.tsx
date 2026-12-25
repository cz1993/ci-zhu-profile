import { ProjectPreview } from "./project-preview";
import "./mirrorarc-preview.css";

const steps = [
  { label: "Source", icon: <path fill="none" stroke="currentColor" strokeWidth="1.4" d="M8 4Q5 1 1 3v10q4-2 7 1 3-3 7-1V3Q11 1 8 4v10" /> },
  { label: "Markdown", icon: <path d="M0 3h2l2.5 4L7 3h2v10H7V7l-2.5 3.5L2 7v6H0Zm12 0h2v6h2l-3 4-3-4h2Z" /> },
  { label: "Trace", icon: <path fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" d="m6 6 3-3a3 3 0 0 1 4 4l-3 3m0 0-3 3a3 3 0 0 1-4-4l3-3m0 4 4-4" /> },
];

const trace = "M169 105C240 45 55 3 57 120";

function Journal() {
  return (
    <g transform="translate(17 82) rotate(-6 89 52)" strokeLinejoin="round">
      <ellipse cx="91" cy="91" rx="86" ry="8" fill="#533617" opacity=".22" filter="url(#ma-shadow)" />
      <path fill="#192848" d="M15 14Q53 3 89 16Q130 4 166 14l14 77q-42-8-80 4v2H80v-2Q44 84 0 91Z" />
      <path fill="#c59a63" stroke="#694931" d="M16 11Q56 1 89 16q40-14 75-5l12 75q-42-5-86 7-41-11-86-6Z" />
      {[0, 3, 6].map(y => (
        <path key={y} transform={`translate(0 ${-y})`} d="M6 85Q53 77 90 91Q123 78 174 84" fill="none" stroke="#ffe9bc" />
      ))}
      <path fill="url(#ma-left)" stroke="#af885b" d="M18 5Q56-4 89 13L90 86Q57 71 7 78Z" />
      <path fill="url(#ma-right)" stroke="#ae8154" d="M89 13Q128-5 162 5L173 78Q131 70 90 86Z" />
      <g transform="translate(24 15) skewX(-7)">
        <circle cx="18" cy="12" r="8" fill="#e75726" />
        <path fill="#293957" d="M0 30l15-14 8 4L36 6l18 18 7 10Z" />
        <path fill="#fff5db" d="M8 24l7-8 8 4 13-14 11 13-8-4-5 3 2-9-10 17-9-6Z" />
        <path stroke="#37425a" strokeWidth="1.6" opacity=".72" d="M0 38l57 4M0 43l59 5M0 48l42 3" />
        <path className="ma-source" stroke="#e65725" strokeWidth="2.6" d="M0 55l31 2" pathLength="1" />
      </g>
      <g transform="translate(103 19) skewY(-7) skewX(6)">
        <path fill="#2b3652" d="M0 0h4l5 7 5-7h4v18h-4V7l-5 7-5-7v11H0ZM25 0h4v11h4l-6 7-6-7h4Z" />
        <g stroke="#44516a" strokeWidth="2" opacity=".82">
          <path className="ma-lines" pathLength="1" d="M0 25h51M0 31h45M0 37h52M0 43h31M0 49h40" />
        </g>
        <path fill="#de5225" d="M-2 60v20l6-5 6 5V57Z" />
        <path stroke="#982e1a" d="M-1 61v16l5-4 5 4V58" fill="none" />
      </g>
      <g transform="translate(89 13)">
        <g className="ma-leaf" opacity="0">
          <path fill="url(#ma-right)" stroke="#ab875c" d="M0 0Q38-22 73-10L84 63Q39 52 0 73Z" />
          <path d="M14 12l46-6M15 19l48-6M16 26l35-5" stroke="#b6a189" strokeWidth="2" />
        </g>
      </g>
    </g>
  );
}

function PaperCrane() {
  return (
    <g transform="translate(151 53)">
      <g className="ma-crane">
        <g className="ma-far-wing">
          <path fill="#b62c13" d="M-11 6 6-37 14 8Z" />
          <path fill="#ee572a" d="M-8 7 6-37 2 5Z" />
        </g>
        <path fill="#db381b" d="M-14 14-50-8 7 5 30-22 21 8 7 19Z" />
        <path fill="#ff9157" d="M-50-8-4 8 7 5Z" />
        <path fill="#9d271e" d="M-19 11 13 5 7 19Z" />
        <path fill="#ff723b" d="M7 19 30-22 21 8Z" />
        <path fill="#b63418" d="M30-22 44-12 28-15Z" />
        <g className="ma-wing">
          <path fill="#fa4a1c" d="M-15 13-39-38 13 5Z" />
          <path fill="#ff8955" d="M-39-38-5 5 13 5Z" />
          <path fill="#c53319" d="M-15 13-5 5 13 5Z" />
        </g>
      </g>
    </g>
  );
}

export function MirrorArcPreview() {
  return (
    <ProjectPreview name="MirrorArc" steps={steps}>
      <img loading="lazy" alt="" src="/mirrorarc-reflection.jpg" width="1536" height="512" />
      <svg className="drawing" viewBox="0 0 400 200" role="img"
        aria-label="MirrorArc keeps a source intact while a Markdown mirror refreshes. A paper crane traces the link back to the original.">
        <defs>
          <filter id="ma-shadow"><feGaussianBlur stdDeviation="4" /></filter>
          <linearGradient id="ma-left">
            <stop stopColor="#fcf0cf" /><stop offset=".57" stopColor="#fffdef" /><stop offset="1" stopColor="#c7a67d" />
          </linearGradient>
          <linearGradient id="ma-right">
            <stop stopColor="#9d7b57" /><stop offset=".1" stopColor="#efe0bf" /><stop offset=".52" stopColor="#fffef3" /><stop offset="1" stopColor="#f2dcb2" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="#222d46" strokeWidth="1.2" strokeLinecap="round">
          <path d="M220 42q6-1 9 3 1-6 6-8m6-11q4 0 6 3 1-4 5-5m-9 25q3-1 6 1 1-4 4-5" />
        </g>
        <g fill="none" stroke="#ffeed0">
          <ellipse className="ma-ripple" cx="294" cy="175" rx="51" ry="5" />
          <ellipse className="ma-ripple" cx="294" cy="175" rx="51" ry="5" style={{ animationDelay: "-1.5s" }} />
        </g>
        <Journal />
        <path className="ma-trace" d={trace} pathLength="1"
          fill="none" stroke="#b34820" strokeWidth="1.3" strokeDasharray=".015 .018" />
        <path className="ma-point" d={trace} pathLength="1" fill="none"
          stroke="#bd3015" strokeWidth="6" strokeLinecap="round" strokeDasharray=".001 1.1" />
        <PaperCrane />
      </svg>
    </ProjectPreview>
  );
}
