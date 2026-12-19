import { nodeIds, nodeInfo, routes, type NodeId } from "@/content/universe";

// Front view in percentages, plus depth. An authored layout keeps a skill in
// the same place when visitors follow it across different projects.
type Coordinates = readonly [number, number, number];
export const layout: Record<NodeId, Coordinates> = {
  optimization: [82.5, 55.5, 9],
  "graph-theory": [14, 23, 26],
  "relational-algebra": [36, 89, -20],
  probability: [10, 51, 0],
  statistics: [79, 19, 22],
  "operations-research": [55.5, 90, 6],
  "markov-chains": [8.5, 31.5, 6],
  "game-theory": [83, 40, -15],
  "information-retrieval": [91.5, 55.5, -13],
  "human-factors": [46, 85, 16],
  logic: [21, 73.5, -11],
  systems: [84, 29, 10],
  "capacity-monitoring": [33.5, 27.5, 4],
  "azure-data-factory": [59, 7.5, -21],
  "master-model": [11, 78, 14],
  "risk-ranking": [22, 21, 12],
  "ms-fabric": [63.5, 14, 25],
  "azure-sql": [58.5, 80.5, -11],
  "power-bi": [17, 55, 5],
  "sql-server": [63.5, 89, 16],
  pipelines: [58, 21.5, 1],
  "metadata-pipelines": [38.5, 8, -16],
  spark: [73, 90, -4],
  medallion: [75, 63, -3],
  mlops: [24, 83, 24],
  forecasting: [81, 73.5, -5],
  "model-evaluation": [49.5, 15.5, -7],
  "commerce-analytics": [33, 19.5, 13],
  "customer-analytics": [92.5, 38.5, 6],
  "azure-search": [69, 28.5, 2],
  retrieval: [8, 40, 8],
  "human-review": [68.5, 78, 18],
  "azure-devops": [46, 9, 8],
  "release-controls": [17, 31, -15],
  "source-tracing": [28.5, 37.5, -20],
  "data-lineage": [42, 27.5, -16],
  "metric-governance": [84, 83.5, 6],
  heuristics: [36.5, 66.5, 1],
  "agent-workflows": [86.5, 63, 20],
  solid: [50, 75.5, 10],
  validation: [17.5, 47.5, -13],
  "self-service": [54, 60.5, 12],
  "shared-measures": [33.5, 41.5, 21],
  "map-risk": [70.5, 56, -10],
  "agent-delivery": [59.5, 33.5, -14],
  "platform-savings": [47.5, 38.5, 12],
  "reporting-time": [35, 50.5, 2],
  "inventory-planning": [45, 47, 14],
  "service-evidence": [37, 34, 23],
  "release-time": [61.5, 45, 13],
  "purchase-journey": [41.5, 56, -11],
  "source-provenance": [69, 35.5, -13],
  "metric-impact": [59, 66.5, 3],
  "agent-review": [50.5, 31, 22],
  "island-discoveries": [26, 61, 15],
  "fabric-transition": [47.5, 67.5, -11],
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
  path?: NodeId[],
  tour?: { previous?: NodeId; blend: number },
) {
  g.clearRect(0, 0, g.canvas.width, g.canvas.height);
  g.lineCap = "butt";
  const compact = g.canvas.clientWidth <= 510;
  for (let pass = 0; pass < (active ? 2 : 1); pass++) {
    edges.forEach(({ from, to, via, style }, i) => {
      const start = path?.indexOf(nodeIds[from]) ?? -1;
      const end = path?.indexOf(nodeIds[to]) ?? -1;
      const lit = path ? start >= 0 && end >= 0 && Math.abs(end - start) === 1 : !!active && via.has(active);
      const leaving = tour && tour.blend < 1 && tour.previous && via.has(tour.previous);
      const light = tour ? (lit ? tour.blend : 0) + (leaving ? 1 - tour.blend : 0) : Number(lit);
      if (Number(light > 0) !== pass) return;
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
      g.strokeStyle = light ? ink.accent : ink.edge;
      const muted = tour ? 0.048 : 0.085;
      g.globalAlpha = active ? muted + light * (1 - muted) : depth * (dashed ? 0.26 : double ? 0.33 : 0.4);
      g.lineWidth = (light ? 2 : double ? 1.05 : 1.7) * (compact ? 0.8 : 1);
      if (dashed) g.setLineDash(compact ? [4, 4] : [6, 5]);
      g.stroke();
      if (dashed) g.setLineDash([]);
      if ((active && !lit) || (!path && (dashed || (!lit && i % 3)))) return;
      // In search mode trace the reconstructed path in order, including edges
      // traversed against their storage direction. Every link has unit weight.
      let phase = (time * (0.108 + (i % 7) * 0.009) + i * 0.618) % 1;
      if (path) {
        phase = (time % (path.length - 1)) - Math.min(start, end);
        if (phase < 0 || phase >= 1) return;
        if (end < start) phase = 1 - phase;
      }
      g.globalAlpha = Math.sin(phase * Math.PI) * (active ? light : 0.6);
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
  "self-service",
  "map-risk",
  "ms-fabric",
  "agent-workflows",
  "mlops",
  "service-evidence",
  "shared-measures",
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
const firstLabels = new Set(featured.slice(0, 3));

type Rect = { x: number; y: number; w: number; h: number };
const intersects = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

// A spotlight has at most eight labels. Solve the most constrained names first.
// Dragging can put two nodes in the same place, so keep the best partial layout
// and bound the work even if no complete layout exists.
function arrangeSpotlight(choices: Map<number, Rect[]>, active: number) {
  const order = [...choices.keys()].sort((a, b) => choices.get(a)!.length - choices.get(b)!.length);
  const placed = new Map<number, Rect>();
  let best = new Map<number, Rect>();
  let budget = 1400;
  function place(index: number): boolean {
    if (placed.size > best.size && placed.has(active)) best = new Map(placed);
    if (index === order.length) return true;
    const id = order[index];
    for (const box of choices.get(id)!) {
      if (--budget <= 0) return false;
      const padded = { x: box.x - 4, y: box.y - 4, w: box.w + 8, h: box.h + 8 };
      if ([...placed.values()].some((r) => intersects(r, padded))) continue;
      placed.set(id, box);
      if (place(index + 1)) return true;
      placed.delete(id);
    }
    return false;
  }
  if (place(0)) return placed;
  // If the camera projects an impossible label, preserve the selected outcome.
  placed.clear();
  for (const id of [active, ...order]) {
    if (placed.has(id)) continue;
    const box = choices.get(id)?.find((b) => ![...placed.values()].some((r) => intersects(r, b)));
    if (box) placed.set(id, box);
  }
  return placed.size >= best.size ? placed : best;
}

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
  path?: NodeId[],
  spotlight = false,
) {
  const compact = width <= 510;
  const limit = Math.round((compact ? 7 : width < 660 ? 11 : 15) * zoom);
  const available = new Set<NodeId>(path);
  if (active && !path) {
    available.add(active);
    for (const edge of edges)
      if (edge.via.has(active)) {
        available.add(nodes[edge.from].id);
        available.add(nodes[edge.to].id);
      }
  } else if (!path) {
    for (const id of [...featured, ...nodeIds]) available.add(id);
  }
  const radii = symbols.map(
    (symbol, i) => Math.ceil((symbol.offsetWidth * markerScale(points[i].z, zoom)) / 2) + 1,
  );
  const reserved = points.flatMap(({ x, y }, i) => {
    if (spotlight && !available.has(nodeIds[i])) return [];
    const r = radii[i] + (spotlight ? 2 : 0);
    return [{ x: x - r, y: y - r, w: 2 * r, h: 2 * r }];
  });
  if (showAxes(width, height)) reserved.push({ x: 13, y: height - 89, w: 91, h: 89 });
  const sizes = labels.map((label) => ({ w: label.offsetWidth, h: label.offsetHeight }));
  let locations = new Map<number, Rect>();
  const choices = new Map<number, Rect[]>();
  for (const id of available) {
    const i = nodeIds.indexOf(id);
    if (!spotlight && locations.size >= limit) break;
    const { x, y } = points[i];
    const { w, h } = sizes[i];
    const gap = radii[i] + (spotlight ? 6 : compact ? 1 : 3);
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
    // Try extra space for a short leader on the primary outcomes.
    // Re-evaluate the available space after rotation, zoom or a resize.
    if (firstLabels.has(id) || (spotlight && active === id)) {
      const above = y < height / 2;
      const offset = x < width / 2 ? -0.15 : 0.15;
      for (const lead of compact ? [0, 3, 6, 9, 12, 18] : [4, 12, 22]) {
        candidates.unshift([x - w / 2 + w * offset, above ? y - h - gap - lead : y + gap + lead]);
      }
    }
    if (spotlight) {
      // Prefer open space outside the focused group. Long labels can slide
      // along either side of their marker on narrow screens.
      const direction = y < height / 2 ? -1 : 1;
      if (id !== active && direction < 0) candidates.unshift([x - w / 2, y - h - gap]);
      for (const extra of [0, 8, 16, 24, 32, 40]) {
        for (const side of [direction, -direction]) {
          candidates.push([x + gap + extra, y - h / 2], [x - w - gap - extra, y - h / 2]);
          for (const alignment of [0.5, 0.25, 0.75, 0, 1]) {
            candidates.push([x - alignment * w, y + side * (gap + extra) - (side < 0 ? h : 0)]);
          }
        }
      }
    }
    // Retain a visible label while the pointer moves between it and its marker.
    if (!spotlight && id === active && labels[i].style.visibility === "visible") {
      const m = new DOMMatrixReadOnly(labels[i].style.transform);
      candidates.unshift([x + m.m41, y + m.m42]);
    }
    // Leave a margin for the idle camera movement at the sides of the frame.
    const margin = compact ? 5 : 9;
    if (w + 2 * margin > width) continue;
    const options: Rect[] = [];
    for (const [cx, cy] of candidates) {
      const px = Math.max(margin, Math.min(width - w - margin, cx));
      const py = spotlight ? Math.max(6, Math.min(height - h - 6, cy)) : cy;
      const box = { x: x + Math.round(px - x), y: y + Math.round(py - y), w, h };
      if (box.y < 4 || box.y + h >= height - 4 || reserved.some((r) => intersects(r, box))) continue;
      if (options.some((o) => o.x === box.x && o.y === box.y)) continue;
      options.push(box);
      if (!spotlight) break;
    }
    if (spotlight) {
      if (options.length) choices.set(i, options);
      continue;
    }
    const box = options[0];
    if (!box) continue;
    locations.set(i, box);
    reserved.push({ x: box.x - 5, y: box.y - 5, w: w + 10, h: h + 10 });
  }
  if (spotlight && active) locations = arrangeSpotlight(choices, nodeIds.indexOf(active));
  labels.forEach((label, i) => {
    const box = locations.get(i);
    label.style.visibility = box ? "visible" : "hidden";
    if (!box) return;
    const dx = Math.round(box.x - points[i].x),
      dy = Math.round(box.y - points[i].y);
    label.style.transform = "translate(" + dx + "px," + dy + "px)";
    if (!firstLabels.has(nodeIds[i]) && !spotlight) {
      label.removeAttribute("data-leader");
      return;
    }
    const side = spotlight && dy < 0 && dy + box.h > 0;
    const x = side ? (dx < 0 ? box.w : 0) : box.w / 2;
    const y = side ? -dy : dy > 0 ? 0 : box.h;
    const distance = Math.hypot(dx + x, dy + y) - radii[i];
    label.style.setProperty("--line-x", x + "px");
    label.toggleAttribute("data-leader", distance > 6 && (side || dy > 0 || dy + box.h < 0));
    label.style.setProperty("--line-length", Math.max(0, distance) + "px");
    label.style.setProperty("--line-start", y + "px");
    label.style.setProperty("--line-angle", Math.atan2(-dy - y, -dx - x) + "rad");
  });
}
