import { nodeIds, nodeInfo, routes, type NodeId } from "@/content/universe";

// Front view in percentages, plus depth. An authored layout keeps a skill in
// the same place when visitors follow it across different projects.
type Coordinates = readonly [number, number, number];
export const layout: Record<NodeId, Coordinates> = {
  optimization: [18, 31.5, 9],
  "graph-theory": [44, 44.5, 26],
  "relational-algebra": [35, 48.5, -20],
  probability: [63, 89, 0],
  statistics: [48.5, 76.5, 22],
  "operations-research": [79, 81, 6],
  "markov-chains": [11, 78, 6],
  "game-theory": [36, 89, -15],
  "information-retrieval": [83, 41.5, -13],
  "human-factors": [69, 55, 16],
  logic: [67.5, 28, -11],
  systems: [49, 17, 10],
  "ms-fabric": [32, 28.5, 25],
  "azure-sql": [19, 46.5, -11],
  "power-bi": [39.5, 35, 5],
  "sql-server": [24, 54, 16],
  pipelines: [46, 9, 1],
  "metadata-pipelines": [40.5, 52.5, -16],
  spark: [38.5, 8, -4],
  medallion: [7, 34.5, -3],
  mlops: [70.5, 76, 24],
  forecasting: [85, 66.5, -5],
  "model-evaluation": [53, 89, -7],
  "commerce-analytics": [24, 83, 13],
  "customer-analytics": [37, 68, 6],
  "azure-search": [92.5, 38.5, 2],
  retrieval: [91.5, 55.5, 8],
  "human-review": [68, 37.5, 18],
  "azure-devops": [57.5, 7.5, 8],
  "release-controls": [84, 29, -15],
  "source-tracing": [54.5, 59, -20],
  "data-lineage": [58.5, 35, -16],
  "metric-governance": [46, 85, 6],
  heuristics: [59, 66, 1],
  "agent-workflows": [47.5, 29, 20],
  solid: [63.5, 14, 10],
  validation: [40.5, 28, -13],
  "platform-savings": [14, 23, 12],
  "reporting-time": [10, 51, 2],
  "inventory-planning": [60.5, 77, 14],
  "service-evidence": [81.5, 55, 23],
  "release-time": [79, 19, 13],
  "purchase-journey": [21, 73.5, -11],
  "source-provenance": [73, 62.5, -13],
  "metric-impact": [46, 66.5, 3],
  "agent-review": [60, 46, 22],
  "fabric-transition": [33, 19.5, -11],
};
export const nodes = nodeIds.map((id) => ({ id, ...nodeInfo(id), position: layout[id] }));
export type Point = { x: number; y: number; z: number };
export type Camera = { yaw: number; pitch: number; zoom: number; dx: number; dy: number };
export const home: Camera = { yaw: 0, pitch: 0, zoom: 1, dx: 0, dy: 0 };

type Edge = { from: number; to: number; via: Set<NodeId>; style: "solid" | "double" | "dashed" };
// Each relationship is drawn once. A repeated pair can take part in several
// paths. Selecting any of them should illuminate that edge.
function buildEdges() {
  const edges = new Map<string, Edge>();
  for (const { skill, idea, outcome } of routes) {
    function add(a: NodeId, b: NodeId, style: Edge["style"]) {
      const key = a + "/" + b;
      const edge = edges.get(key) ?? {
        from: nodeIds.indexOf(a),
        to: nodeIds.indexOf(b),
        via: new Set<NodeId>(),
        style,
      };
      edge.via.add(idea);
      edge.via.add(skill);
      edge.via.add(outcome.id);
      edges.set(key, edge);
    }
    add(idea, skill, "solid");
    add(skill, outcome.id, "double");
    add(idea, outcome.id, "dashed");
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

// Keep the same depth cue on each shape, including when labels are placed.
export function markerScale(depth: number, zoom: number) {
  return (1 + depth / 190) * Math.min(1.55, Math.sqrt(zoom));
}

// Read once for the initial frame and again on a theme change, even when paused.
export function drawingInk(element: HTMLElement) {
  const css = getComputedStyle(element);
  return {
    edge: css.getPropertyValue("--ink").trim(),
    accent: css.getPropertyValue("--accent").trim(),
    paper: css.getPropertyValue("--bg").trim(),
  };
}

// The XYZ triad tracks the camera, starting with an isometric basis.
function showAxes(width: number, height: number) {
  return width >= 550 && height >= 400;
}

function drawAxes(g: CanvasRenderingContext2D, view: Camera, ink: string) {
  const height = g.canvas.clientHeight;
  if (!showAxes(g.canvas.clientWidth, height)) return;
  g.save();
  g.translate(57, height - 44);
  g.font = "12px Menlo, monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.strokeStyle = g.fillStyle = ink;
  g.lineWidth = 1;
  g.globalAlpha = 0.88;
  const axes = [
    ["X", -Math.SQRT1_2, 1 / Math.sqrt(6)],
    ["Y", Math.SQRT1_2, 1 / Math.sqrt(6)],
    ["Z", 0, -2 / Math.sqrt(6)],
  ] as const;
  for (const [name, u, v] of axes) {
    const x = u * Math.cos(view.yaw) + Math.sin(view.yaw) / Math.sqrt(3);
    const z = Math.cos(view.yaw) / Math.sqrt(3) - u * Math.sin(view.yaw);
    const y = v * Math.cos(view.pitch) - z * Math.sin(view.pitch);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(x * 27, y * 27);
    g.stroke();
    const offset = 27 + 8 / Math.max(0.1, Math.hypot(x, y));
    g.fillText(name, x * offset, y * offset);
  }
  g.restore();
}

// Paint the selected triangles last so they read cleanly at crossings.
export function drawNetwork(
  g: CanvasRenderingContext2D,
  points: Point[],
  active: NodeId | undefined,
  time: number,
  ink: ReturnType<typeof drawingInk>,
  view: Camera,
) {
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.lineCap = "butt";
  const compact = g.canvas.clientWidth <= 510;
  for (let pass = 0; pass < (active ? 2 : 1); pass++) {
    edges.forEach(({ from, to, via, style }, i) => {
      const lit = !!active && via.has(active);
      if (Number(lit) !== pass) return;
      const a = points[from],
        b = points[to];
      const dx = b.x - a.x,
        dy = b.y - a.y;
      const length = Math.hypot(dx, dy);
      if (length < 1) return;
      const dashed = style === "dashed",
        double = style === "double";
      const gap = double ? (compact ? 1.15 : 1.65) : 0;
      const ox = (gap * dy) / length,
        oy = (-gap * dx) / length;
      g.beginPath();
      g.moveTo(a.x + ox, a.y + oy);
      g.lineTo(b.x + ox, b.y + oy);
      if (double) {
        g.moveTo(a.x - ox, a.y - oy);
        g.lineTo(b.x - ox, b.y - oy);
      }
      const depth = 0.78 + (a.z + b.z) * 0.004;
      g.strokeStyle = lit ? ink.accent : ink.edge;
      g.globalAlpha = lit ? 1 : active ? 0.1 : depth * (dashed ? 0.61 : double ? 0.73 : 0.9);
      g.lineWidth = (lit ? 2 : double ? 1.05 : 1.7) * (compact ? 0.8 : 1);
      if (dashed) g.setLineDash(compact ? [4, 4] : [6, 5]);
      g.stroke();
      if (dashed) g.setLineDash([]);
      if (dashed || (active && !lit) || (!lit && i % 3)) return;
      // Only solid and double edges carry a signal. Dashed edges express relevance.
      const phase = (time * (0.108 + (i % 7) * 0.009) + i * 0.618) % 1;
      g.globalAlpha = Math.sin(phase * Math.PI);
      g.fillStyle = ink.accent;
      g.strokeStyle = ink.paper;
      g.lineWidth = 1;
      g.beginPath();
      g.arc(a.x + phase * dx, a.y + phase * dy, lit ? 3.1 : 2.25, 0, 2 * Math.PI);
      g.fill();
      g.stroke();
    });
  }
  g.globalAlpha = 1;
  drawAxes(g, view, ink.edge);
}

const featured: NodeId[] = [
  "reporting-time",
  "platform-savings",
  "release-time",
  "graph-theory",
  "ms-fabric",
  "agent-workflows",
  "mlops",
  "service-evidence",
  "statistics",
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
export const firstLabels = new Set(featured.slice(0, 3));

type Rect = { x: number; y: number; w: number; h: number };
const intersects = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// Keep names clear of the markers. Give the selected route priority, and
// reveal additional labels at closer zoom levels.
export function placeLabels(
  labels: HTMLElement[],
  symbols: HTMLElement[],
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
  const radii = symbols.map(
    (symbol, i) => Math.ceil((symbol.offsetWidth * markerScale(points[i].z, zoom)) / 2) + 1,
  );
  const reserved = points.map(({ x, y }, i) => {
    const r = radii[i];
    return { x: x - r, y: y - r, w: 2 * r, h: 2 * r };
  });
  if (showAxes(width, height)) reserved.push({ x: 13, y: height - 89, w: 91, h: 89 });
  const sizes = labels.map((label) => ({ w: label.offsetWidth, h: label.offsetHeight }));
  const locations = new Map<number, Rect>();
  for (const id of available) {
    if (locations.size >= limit) break;
    const i = nodeIds.indexOf(id);
    const { x, y } = points[i];
    const { w, h } = sizes[i];
    const gap = radii[i] + (compact ? 1 : 3);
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
    // The three results near the perimeter have room for a short leader.
    // Re-evaluate the available space after rotation, zoom or a resize.
    if (firstLabels.has(id)) {
      const above = y < height / 2;
      const offset = x < width / 2 ? -0.15 : 0.15;
      for (const lead of compact ? [0, 3, 6, 9, 12, 18] : [4, 12, 22]) {
        candidates.unshift([x - w / 2 + w * offset, above ? y - h - gap - lead : y + gap + lead]);
      }
    }
    // Retain a visible label while the pointer moves between it and its marker.
    if (id === active && labels[i].style.visibility === "visible") {
      const m = new DOMMatrixReadOnly(labels[i].style.transform);
      candidates.unshift([x + m.m41, y + m.m42]);
    }
    // Leave a margin for the idle camera movement at the sides of the frame.
    const margin = compact ? 5 : 9;
    const box = candidates
      .map(([cx, cy]) => ({ x: Math.max(margin, Math.min(width - w - margin, cx)), y: cy, w, h }))
      .find((b) => b.y >= 4 && b.y + h < height - 4 && !reserved.some((r) => intersects(r, b)));
    if (!box) continue;
    locations.set(i, box);
    reserved.push({ x: box.x - 5, y: box.y - 5, w: w + 10, h: h + 10 });
  }
  labels.forEach((label, i) => {
    const box = locations.get(i);
    label.style.visibility = box ? "visible" : "hidden";
    if (!box) return;
    const dx = Math.round(box.x - points[i].x),
      dy = Math.round(box.y - points[i].y);
    label.style.transform = "translate(" + dx + "px," + dy + "px)";
    if (!firstLabels.has(nodeIds[i])) return;
    const x = box.w / 2,
      y = dy > 0 ? 0 : box.h;
    const distance = Math.hypot(dx + x, dy + y) - radii[i];
    label.toggleAttribute("data-leader", distance > 5 && (dy > 0 || dy + box.h < 0));
    label.style.setProperty("--line-length", Math.max(0, distance) + "px");
    label.style.setProperty("--line-start", y + "px");
    label.style.setProperty("--line-angle", Math.atan2(-dy - y, -dx - x) + "rad");
  });
}
