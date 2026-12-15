import { nodeIds, nodeInfo, routes, type NodeId } from "@/content/universe";

// Front view in percentages, plus depth. An authored layout keeps a skill in
// the same place when visitors follow it across different projects.
type Coordinates = readonly [number, number, number];
export const layout: Record<NodeId, Coordinates> = {
  optimization: [18, 26, 9],
  "graph-theory": [48, 48, 26],
  "relational-algebra": [30, 51, -20],
  probability: [63, 89, 0],
  statistics: [46, 75, 22],
  "operations-research": [79, 81, 6],
  "markov-chains": [10, 72, 6],
  "game-theory": [36, 89, -15],
  "information-retrieval": [82, 43, -13],
  "human-factors": [69, 54, 16],
  logic: [65, 27, -11],
  systems: [47, 17, 10],
  "ms-fabric": [31, 31, 25],
  "azure-sql": [10, 44, -11],
  "power-bi": [38, 41, 5],
  "sql-server": [18, 58, 16],
  pipelines: [36, 13, 1],
  "metadata-pipelines": [39, 56, -16],
  spark: [20, 16, -4],
  medallion: [9, 32, -3],
  mlops: [70, 75, 24],
  forecasting: [85, 67, -5],
  "model-evaluation": [53, 89, -7],
  "commerce-analytics": [24, 83, 13],
  "customer-analytics": [31, 72, 6],
  "azure-search": [91, 34, 2],
  retrieval: [92, 55, 8],
  "human-review": [72, 38, 18],
  "azure-devops": [56, 8, 8],
  "release-controls": [80, 21, -15],
  "source-tracing": [56, 56, -20],
  "data-lineage": [58, 36, -16],
  "metric-governance": [47, 85, 6],
  heuristics: [59, 66, 1],
  "agent-workflows": [50, 28, 20],
  solid: [68, 11, 10],
  validation: [40, 27, -13],
  "platform-savings": [22, 40, 12],
  "reporting-time": [30, 61, 2],
  "inventory-planning": [61, 78, 14],
  "service-evidence": [81, 55, 23],
  "release-time": [65, 19, 13],
  "purchase-journey": [20, 70, -11],
  "source-provenance": [71, 64, -13],
  "metric-impact": [48, 66, 3],
  "agent-review": [62, 46, 22],
  "fabric-transition": [29, 20, -11],
};
export const colors = { Knowledge: "#b2a1ff", Experience: "#5df3db", Outcome: "#ffbc70" };
export const nodes = nodeIds.map((id) => ({ id, ...nodeInfo(id), position: layout[id] }));
export type Point = { x: number; y: number; z: number };
export type Camera = { yaw: number; pitch: number; zoom: number; dx: number; dy: number };
export const home: Camera = { yaw: 0, pitch: 0, zoom: 1, dx: 0, dy: 0 };

type Edge = { from: number; to: number; via: Set<NodeId>; context: boolean };
// Each relationship is drawn once. A repeated pair can take part in several
// paths. Selecting any of them should illuminate that edge.
function buildEdges() {
  const edges = new Map<string, Edge>();
  for (const { skill, idea, outcome } of routes) {
    function add(a: NodeId, b: NodeId, context = false) {
      const key = a + "/" + b;
      const edge = edges.get(key) ?? {
        from: nodeIds.indexOf(a),
        to: nodeIds.indexOf(b),
        via: new Set<NodeId>(),
        context,
      };
      edge.via.add(idea);
      edge.via.add(skill);
      edge.via.add(outcome.id);
      edges.set(key, edge);
    }
    add(idea, skill);
    add(skill, outcome.id);
    add(idea, outcome.id, true);
  }
  return [...edges.values()];
}
export const edges = buildEdges();

export function project([u, v, z]: Coordinates, view: Camera, width: number, height: number): Point {
  const x = (u - 50) * (1 - z / 170),
    y = (v - 50) * (1 - z / 170);
  const { yaw, pitch, dx, dy, zoom } = view;
  const side = x * Math.cos(yaw) + z * Math.sin(yaw);
  const depth = z * Math.cos(yaw) - x * Math.sin(yaw);
  const vertical = y * Math.cos(pitch) - depth * Math.sin(pitch);
  const distance = depth * Math.cos(pitch) + y * Math.sin(pitch);
  const scale = zoom / (1 - distance / 170);
  return {
    x: width * (0.5 + (side * scale) / 100 + dx),
    y: height * (0.5 + (vertical * scale) / 100 + dy),
    z: distance,
  };
}

// Seed a fine trail along each link. It follows both endpoints through
// rotation and zoom and disappears with its link when the view is focused.
const trails = edges.map((_, i) => {
  let seed = i + 1;
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  return Array.from({ length: 38 }, () => ({
    t: rand(),
    x: (rand() + rand() - 1) * 28,
    y: (rand() + rand() - 1) * 28,
    size: 0.45 + rand() * 0.99,
  }));
});

// Project real 3D relationships into the same coordinate space as the
// interactive HTML markers. Small pulses travel from concepts toward results.
export function drawNetwork(
  g: CanvasRenderingContext2D,
  points: Point[],
  active: NodeId | undefined,
  time: number,
) {
  const tau = Math.PI * 2;
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.lineCap = "round";
  g.globalCompositeOperation = "lighter";
  for (let pass = 0; pass < (active ? 2 : 1); pass++) {
    edges.forEach(({ from, to, via, context }, i) => {
      const lit = !!active && via.has(active);
      if (Number(lit) !== pass) return;
      const a = points[from],
        b = points[to];
      const c1 = colors[nodes[from].kind],
        c2 = colors[nodes[to].kind];
      const gradient = g.createLinearGradient(a.x, a.y, b.x, b.y);
      gradient.addColorStop(0, c1);
      gradient.addColorStop(0.55, context ? "#8c9fff" : "#69bfff");
      gradient.addColorStop(1, c2);
      const deep = 0.86 + (a.z + b.z) * 0.005;
      const brightness = lit ? 1 : active ? 0.24 : 1;
      const bend = (i % 2 ? 1 : -1) * (context ? 0.14 : 0.053);
      const cx = (a.x + b.x) / 2 + (b.y - a.y) * bend,
        cy = (a.y + b.y) / 2 - (b.x - a.x) * bend;
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.quadraticCurveTo(cx, cy, b.x, b.y);
      g.strokeStyle = gradient;
      g.globalAlpha = (lit ? 0.09 : context ? 0.014 : 0.042) * brightness;
      g.lineWidth = lit ? 8 : 4;
      g.stroke();
      g.globalAlpha = (lit ? (context ? 0.48 : 0.86) : context ? 0.26 : 0.58) * deep * brightness;
      g.lineWidth = lit ? 1.7 : context ? 0.8 : 1.05;
      g.stroke();
      if (context || (active && !lit)) return;
      g.fillStyle = gradient;
      g.globalAlpha = lit ? 0.46 : 0.28;
      for (const dust of trails[i]) {
        const { t, x, y, size } = dust;
        g.fillRect(
          (1 - t) ** 2 * a.x + 2 * (1 - t) * t * cx + t * t * b.x + x,
          (1 - t) ** 2 * a.y + 2 * (1 - t) * t * cy + t * t * b.y + y,
          size,
          size,
        );
      }
      // Stagger the pulses, so a subset of links are in motion at any time.
      const phase = (time * (0.108 + (i % 7) * 0.009) + i * 0.618) % 1;
      for (let j = 0; j < 9; j++) {
        const t = phase - j * 0.009;
        if (t <= 0) break;
        const x = (1 - t) ** 2 * a.x + 2 * (1 - t) * t * cx + t * t * b.x;
        const y = (1 - t) ** 2 * a.y + 2 * (1 - t) * t * cy + t * t * b.y;
        g.globalAlpha = Math.sin(t * Math.PI) * (1 - j / 9) * (lit ? 0.92 : 0.63);
        g.fillStyle = j ? c1 : "#d6f5ff";
        g.beginPath();
        g.arc(x, y, (lit ? 1.9 : 1.35) * (1 - j * 0.08), 0, tau);
        g.fill();
      }
    });
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
}

const featured: NodeId[] = [
  "graph-theory",
  "ms-fabric",
  "platform-savings",
  "reporting-time",
  "agent-workflows",
  "mlops",
  "service-evidence",
  "statistics",
  "release-time",
  "optimization",
  "power-bi",
  "markov-chains",
  "forecasting",
  "logic",
  "human-review",
  "azure-devops",
  "game-theory",
  "source-tracing",
  "agent-review",
  "inventory-planning",
  "spark",
  "heuristics",
];
export const firstLabels = new Set(featured.slice(0, 6));

type Rect = { x: number; y: number; w: number; h: number };
const intersects = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// Keep names clear of the markers. Give the selected route priority, and
// reveal additional labels at closer zoom levels.
export function placeLabels(
  labels: HTMLElement[],
  points: Point[],
  active: NodeId | undefined,
  width: number,
  height: number,
  zoom: number,
) {
  const compact = width <= 510;
  const limit = Math.round((compact ? 7 : width < 660 ? 11 : 15) * zoom);
  const available = new Set<NodeId>();
  if (active) {
    available.add(active);
    for (const edge of edges)
      if (edge.via.has(active)) {
        available.add(nodes[edge.from].id);
        available.add(nodes[edge.to].id);
      }
  } else {
    for (const id of [...featured, ...nodeIds]) available.add(id);
  }
  const reserved = points.map(({ x, y }, i) => {
    const r = (nodes[i].kind === "Outcome" ? 13 : 10) * (compact ? 0.81 : 1);
    return { x: x - r, y: y - r, w: 2 * r, h: 2 * r };
  });
  const sizes = labels.map((label) => ({ w: label.offsetWidth, h: label.offsetHeight }));
  const locations = new Map<number, Rect>();
  for (const id of available) {
    if (locations.size >= limit) break;
    const i = nodeIds.indexOf(id);
    const { x, y } = points[i];
    const { w, h } = sizes[i];
    const gap = (nodes[i].kind === "Outcome" ? 16 : 13) * (compact ? 0.78 : 1);
    if (x < 0 || y < 0 || x > width || y > height) continue;
    const candidates = [
      [x - w / 2, y + gap],
      [x - w / 2, y - h - gap],
      [x + gap, y - h / 2],
      [x - w - gap, y - h / 2],
      [x + gap * 0.7, y + gap * 0.7],
      [x - w - gap * 0.7, y + gap * 0.7],
      [x + gap * 0.7, y - h - gap * 0.7],
      [x - w - gap * 0.7, y - h - gap * 0.7],
      [x - w * 0.15, y + gap],
      [x - w * 0.85, y + gap],
      [x - w * 0.15, y - h - gap],
      [x - w * 0.85, y - h - gap],
    ];
    // Retain a visible label while the pointer moves between it and its marker.
    if (id === active && labels[i].style.visibility === "visible") {
      const m = new DOMMatrixReadOnly(labels[i].style.transform);
      candidates.unshift([x + m.m41, y + m.m42]);
    }
    const box = candidates
      .map(([cx, cy]) => ({ x: Math.max(2, Math.min(width - w - 2, cx)), y: cy, w, h }))
      .find((b) => b.y >= 2 && b.y + h < height - 2 && !reserved.some((r) => intersects(r, b)));
    if (!box) continue;
    locations.set(i, box);
    reserved.push({ x: box.x - 5, y: box.y - 5, w: w + 10, h: h + 10 });
  }
  labels.forEach((label, i) => {
    const box = locations.get(i);
    label.style.visibility = box ? "visible" : "hidden";
    if (box)
      label.style.transform =
        "translate(" + Math.round(box.x - points[i].x) + "px," + Math.round(box.y - points[i].y) + "px)";
  });
}
