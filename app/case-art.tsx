import type { caseStudies } from "@/content/site";

// A repeated contour for each case, drawn with one path and scaled instances.
const patterns = {
  fabric: { color: "#69f2d6", path: "M-120 0 0 -48 120 0 0 48Z", y: 2.4, angle: 0, scale: .012 },
  rag: { color: "#a694ff", path: "M-106 0C-106 -86 106 -86 106 0S-106 86 -106 0Z", y: .3, angle: 3, scale: .012 },
  integration: { color: "#67b8ff", path: "M-245 16C-132 -153 -65 108 0 2S155 120 248 -8", y: 1.1, angle: .32, scale: .008 },
  commerce: { color: "#819dfa", path: "M-140 0 0 -62 140 0 0 62Z", y: 0, angle: 2.1, scale: .023 },
  forecast: { color: "#78e8ff", path: "M-257 0Q-125 164 -30 0T228 0", y: .86, angle: .72, scale: .012 },
  "agent-skills": { color: "#6eeeaa", path: "M-110 0C-110 -135 110 135 110 0S-110 135 -110 0Z", y: .3, angle: 2, scale: .006 },
};

export function CaseArt({ id }: { id: typeof caseStudies[number]["id"] }) {
  const pattern = patterns[id];
  return (
    <svg viewBox="-200 -95 400 190" className="case-art" style={{ color: pattern.color }} aria-hidden="true" fill="none" stroke="currentColor">
      <defs><path id={`curve-${id}`} d={pattern.path}/></defs>
      {Array.from({ length: 37 }, (_, i) => (
        <use key={i} href={`#curve-${id}`} opacity={.95 - i * .018}
          transform={`translate(0 ${((i - 18) * pattern.y).toFixed(1)}) rotate(${((i - 18) * pattern.angle).toFixed(2)}) scale(${(1 - i * pattern.scale).toFixed(3)})`}/>
      ))}
    </svg>
  );
}
