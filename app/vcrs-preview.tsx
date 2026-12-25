import { ProjectPreview } from "./project-preview";
import "./vcrs-preview.css";

const steps = [
  { label: "Code", icon: <path fill="none" stroke="currentColor" strokeWidth="1.7" d="m5 4-4 4 4 4m6-8 4 4-4 4M9.7 1 6.3 15" /> },
  { label: "Review", icon: <g stroke="currentColor" strokeWidth="1.6" fill="none"><circle cx="7" cy="7" r="5.5" /><path d="m11 11 4 4M4 7l2 2 4-4" /></g> },
  { label: "Merge", icon: <g stroke="currentColor" strokeWidth="1.5" fill="none"><circle cx="4" cy="3" r="2" /><circle cx="4" cy="13" r="2" /><path d="M4 5v6M4 5q0 4 6 4h4m-3-3 3 3-3 3" /></g> },
];

function Workshop() {
  return (
    <>
      <defs>
        <linearGradient id="vc-sky" x2="0" y2="1">
          <stop stopColor="#281447" /><stop offset=".4" stopColor="#854aca" />
          <stop offset=".72" stopColor="#ff7890" /><stop offset="1" stopColor="#ffc165" />
        </linearGradient>
        <linearGradient id="vc-sun" x2="0" y2="1">
          <stop stopColor="#fff4af" /><stop offset="1" stopColor="#ff9147" />
        </linearGradient>
        <linearGradient id="vc-amber" x2=".25" y2="1">
          <stop stopColor="#fff1a8" /><stop offset=".45" stopColor="#ffad3d" /><stop offset="1" stopColor="#e85323" />
        </linearGradient>
        <linearGradient id="vc-ice" x2=".25" y2="1">
          <stop stopColor="#fff" /><stop offset=".55" stopColor="#9aeaff" /><stop offset="1" stopColor="#4998d6" />
        </linearGradient>
        <pattern id="vc-windows" width="9" height="12" patternUnits="userSpaceOnUse">
          <path d="M1 2h5m-3 5h4" stroke="#ffaf95" strokeWidth="2" opacity=".53" />
        </pattern>
        <pattern id="vc-track" width="20" height="10" patternUnits="userSpaceOnUse">
          <path fill="#b4a4ff" d="M0 0h14l-5 10H-5ZM20 0v10h-5Z" />
        </pattern>
      </defs>
      <rect width="400" height="200" fill="#170e31" />
      <rect x="15" y="7" width="370" height="159" fill="url(#vc-sky)" />
      <circle cx="200" cy="101" r="53" fill="#ff9a5d" opacity=".26" />
      <circle cx="200" cy="101" r="44" fill="url(#vc-sun)" />
      <path stroke="#ff977f" strokeWidth="2" d="M157 95h86m-86 7h86m-85 8h84m-80 8h76" />
      <path fill="#734091" d="M17 116 41 94l39 10 49-23 31 18 19-3 33 23 13-9 52-21 20 10 46-31 37 22v88H17Z" />
      <path fill="#482670" d="M12 54h55v30h42V55h15V40h3v15h7v26h18v42h15v-15h16v24h41v-21h13V82h15V64h13V42h3v22h14v-8h36v18h70v96H12Z" />
      <path fill="url(#vc-windows)" d="M111 60h20v38h-20zM137 86h11v30h-11zM240 85h10v40h-10zM255 70h23v50h-23Z" />
      <path fill="none" stroke="#19112f" strokeWidth="3" d="M85 0q94 84 203 0M148 0q111 66 169 0M31 4q0 65 72 51M303 4q6 64 71 46" />
      <path fill="#251948" stroke="#100e2b" strokeWidth="3" d="M0 0h400v28h-63l-17-14H80L63 28H0ZM0 30h34v133H0Zm400 0h-34v133h34Z" />
      <path fill="#7864a7" d="M86 6h228l-3 3H89ZM6 44h17v107H6Zm371 0h17v107h-17Z" />
      <path stroke="#72efff" strokeWidth="4" d="M102 8h42m112 0h42M16 61v62m368-62v62" />
      <path stroke="#ed9cf9" strokeWidth="3" d="M175 8h50M0 149h400" />
      <path fill="#362769" d="M0 128h58l18 16h248l18-16h58v46H0Z" />
    </>
  );
}

function Robot({ reviewer = false }: { reviewer?: boolean }) {
  const shell = reviewer ? "url(#vc-ice)" : "url(#vc-amber)";
  const lamp = reviewer ? "#6dffff" : "#ffde70";
  return (
    <g transform={reviewer ? "translate(308 89) scale(-1 1)" : "translate(92 89)"}
      stroke="#160f32" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#574279" d="M-16 18h31v39h-31Z" />
      <path stroke="#a98bef" d="M-12 31h23m-23 8h23" />
      <path fill={shell} d="M-42 78v-30l12-11h16l6 8H9l7-8h12l10 12v29Z" />
      <path fill="#493566" d="M-42 57h13l10 20h-23Zm35-5h26v17H-7Z" />
      <path stroke={lamp} d="M-1 58h12" />
      <g className={reviewer ? "vc-reviewer" : "vc-author"}>
        <path d="M-27-14-27-45" strokeWidth="5" />
        <circle cx="-27" cy="-45" r="6" fill={lamp} />
        <path fill={shell} d="M-43-10Q-40-35-16-36H21Q43-35 46-12V9Q45 28 25 28H-18Q-39 28-43 5Z" />
        <path d="M-31-22q5-9 18-9h28" stroke="#fff" strokeWidth="3" opacity=".76" fill="none" />
        <path d="M-10-13Q-7-21 10-21h26Q49-20 50-7V8Q49 20 36 20H8Q-12 19-12 5Z" fill="#392c5e" />
        <rect x="-7" y="-16" width="54" height="31" rx="11" fill="#0e1534" strokeWidth="2" />
        {reviewer ? (
          <g>
            <circle cx="24" r="16" fill="#235383" />
            <circle cx="24" r="11" stroke={lamp} strokeWidth="2.5" fill="#0b234b" />
            <circle className="vc-lens" cx="27" cy="1" r="5" fill={lamp} stroke="none" />
            <circle cx="20" cy="-6" r="2" fill="white" stroke="none" />
          </g>
        ) : (
          <path className="vc-eyes" d="M12-5V6M33-5V6" stroke={lamp} strokeWidth="7" />
        )}
        <rect x="-50" y="-15" width="22" height="29" rx="7" fill="#66518c" />
        <path d="M-43-8v15m8-15v15" stroke="#cba2e9" strokeWidth="2" />
        <path d="M-20 15h-6m6 5h-4" strokeWidth="2" />
      </g>
      <g transform="translate(27 49)">
        <path d="M0 0l26-5" strokeWidth="14" />
        <path d="M0 0l26-5" stroke="#998ac8" strokeWidth="7" />
        <g transform="translate(26 -5)">
          <g className={reviewer ? "vc-inspect" : "vc-weld"}>
            <path d="M0 0 17-24" strokeWidth="14" />
            <path d="M0 0 17-24" stroke="#998ac8" strokeWidth="7" />
            <path d="M10-27l10-6 13 9-9 11-13-5Z" fill={shell} />
            <path d="m26-15 7 3 4-5-6-5Z" fill={lamp} strokeWidth="2" />
          </g>
          <circle r="8" fill={shell} />
        </g>
        <circle r="12" fill={shell} /><circle r="5" fill="#594577" strokeWidth="2" />
      </g>
    </g>
  );
}

export function VcrsPreview() {
  return (
    <ProjectPreview name="VCRS" steps={steps}>
      <svg className="drawing" viewBox="0 0 400 200" role="img"
        aria-label="VCRS separates the author and the reviewer. One robot prepares code, another checks it, and the approved change moves on to merge.">
        <Workshop />
        <Robot /><Robot reviewer />
        <path fill="#372850" stroke="#110d24" strokeWidth="3" d="M0 162h400v29H0Z" />
        <path stroke="#b399ee" strokeWidth="2" d="M0 164h400M0 189h400" />
        {/* One conveyor pitch brings the next change to the same review station. */}
        <g className="vc-transport">
          <rect x="-260" y="170" width="660" height="10" fill="url(#vc-track)" />
          <g transform="translate(200 141)" strokeLinejoin="round">
            <g id="vc-box">
              <rect x="-31" y="-22" width="62" height="44" rx="5" fill="#6750bc" stroke="#130d30" strokeWidth="3" />
              <rect x="-26" y="-17" width="52" height="34" rx="3" fill="#171736" stroke="#c4b4ff" strokeWidth="1.5" />
            </g>
            <g className="vc-code">
              <path id="vc-code" d="m-10-7-8 7 8 7M10-7l8 7-8 7M4-10l-8 20" fill="none" stroke="#f1deff" strokeWidth="3.5" strokeLinecap="round" />
            </g>
            <path className="vc-approval" pathLength="1" d="m-11 0 7 7L11-8" fill="none" stroke="#69ffcd" strokeWidth="5" strokeLinecap="round" />
          </g>
          <g transform="translate(-60 141)">
            <use href="#vc-box" />
            <use href="#vc-code" />
          </g>
        </g>
        <path className="vc-sparks" d="M185 115l7-7m-10 4 2-11m5 17 11-1m-25 5-7 4" fill="none" stroke="#fffbad" strokeWidth="3" strokeLinecap="round" />
        <g className="vc-scan">
          <rect x="171" y="119" width="58" height="9" fill="#54ffe3" opacity=".4" />
          <path d="M171 127h58" stroke="#baffff" strokeWidth="2" />
        </g>
      </svg>
    </ProjectPreview>
  );
}
