import type { nodeInfo } from "@/content/universe";

type Kind = ReturnType<typeof nodeInfo>["kind"];

// One vector definition per kind keeps the markers identical in the map,
// the key, and the server-rendered version. They stay sharp at every zoom.
export function NetworkSymbols() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="net-cyan" cx=".41" cy=".42" r=".61">
          <stop stopColor="#edffff" />
          <stop offset=".19" stopColor="#54eeff" />
          <stop offset=".53" stopColor="#007cb8" />
          <stop offset=".83" stopColor="#053f79" />
          <stop offset="1" stopColor="#16dfff" />
        </radialGradient>
        <radialGradient id="net-rose">
          <stop stopColor="#ffe1f1" />
          <stop offset=".32" stopColor="#ff5387" />
          <stop offset=".75" stopColor="#c21658" />
          <stop offset="1" stopColor="#701742" />
        </radialGradient>
        <radialGradient id="net-amber" cx=".46" cy=".48">
          <stop stopColor="#fffde5" />
          <stop offset=".25" stopColor="#ffdc72" />
          <stop offset=".65" stopColor="#f59512" />
          <stop offset="1" stopColor="#9a4d0b" />
        </radialGradient>
        <symbol id="net-Knowledge" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="29" fill="url(#net-cyan)" stroke="#8ffaff" strokeWidth="3" />
          <g transform="rotate(-23 32 32)" fill="none" stroke="#cafeff" strokeWidth="1.5">
            <ellipse cx="32" cy="32" rx="13" ry="29" />
            <ellipse cx="32" cy="32" rx="24" ry="29" opacity=".66" />
            <path d="M3 32Q32 19 61 32M7 17Q29 6 57 17M6 45Q32 34 58 45M14 55Q32 49 50 55" />
          </g>
          <path d="M5 23A29 29 0 0 1 38 3" fill="none" stroke="white" strokeWidth="3" />
        </symbol>
        <symbol id="net-Experience" viewBox="0 0 64 64">
          <path d="M32 2 59 15 59 46 32 62 5 46 5 15Z" fill="url(#net-rose)" stroke="#ff84a9" strokeWidth="3" />
          <path d="M5 15 32 2 59 15 32 30Z" fill="#ff7097" opacity=".72" />
          <path d="M32 30 59 15 59 46 32 62Z" fill="#7e0036" opacity=".38" />
          <path
            d="m14 11 27 14v32m-18-51 27 14v31M50 11 23 25v32M41 6 14 20v31M5 25l27 15 27-15M5 36l27 15 27-15"
            fill="none"
            stroke="#ffa6be"
            strokeWidth="1.4"
            opacity=".86"
          />
          <path
            d="M5 15 32 30 59 15M32 30V62M5 46V15L32 2 59 15V46"
            fill="none"
            stroke="#ffe1ed"
            strokeWidth="2.5"
          />
        </symbol>
        <symbol id="net-Outcome" viewBox="0 0 64 64">
          <path d="M32 2 56 34 32 62 8 34Z" fill="url(#net-amber)" stroke="#ffce5a" strokeWidth="2.4" />
          <path d="M8 34 32 62 56 34 36 41Z" fill="#6f3909" opacity=".67" />
          <path d="M8 34 32 2 36 41Z" fill="#fff1b3" opacity=".31" />
          <g fill="none" stroke="#ffdb76" strokeWidth=".9">
            <path d="M8 34 27 26 56 34M32 2 27 26 32 62" strokeDasharray="2 2" />
            <path d="M14 26 35 31 50 26M20 18 34 21 44 18M14 41 35 46 50 41M20 48 34 51 44 48" />
            <path d="M32 2 17 36 32 62M32 2 26 39 32 62M32 2 46 37 32 62" />
          </g>
          <path
            d="M8 34 36 41 56 34M36 41 32 2M36 41 32 62M8 34 32 2 56 34"
            fill="none"
            stroke="#fff6d2"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M20 33 32 17 44 33 32 48Z"
            fill="#ffc243"
            fillOpacity=".23"
            stroke="#fffbe9"
            strokeWidth="1.3"
          />
          <path d="M32 0 33 5 40 6 33 7 32 14 31 7 24 6 31 5Z" fill="white" />
        </symbol>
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
