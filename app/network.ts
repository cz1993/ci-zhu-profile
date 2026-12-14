import { foundations, paths, workAreas } from "@/content/connections";

// A fixed layout keeps the same study in the same place on every visit.
// Coordinates are normalized to the map. Depth affects perspective, never rank.
function node(id: string, label: string, href: string, x: number, y: number, z: number) {
  return { id, label, href, x, y, z };
}

const positions = { decisions: .18, platforms: .49, "applied-ai": .79 };
export const nodes = [
  ...foundations.map((item, i) =>
    node(item.id, item.label, item.href, .14, .17 + i * .31, i === 1 ? .08 : -.08)),
  ...paths.map((path, i) =>
    node(path.id, path.label, "/work/" + path.id, i % 2 ? .555 : .445, .063 + i * .164, i % 2 ? -.09 : .09)),
  ...workAreas.map(item =>
    node(item.id, item.label, "#" + item.id, .86, positions[item.id], item.id === "platforms" ? -.08 : .06)),
];

export type MapNode = typeof nodes[number];
const lookup = (id: string) => nodes.find(n => n.id === id)!;
export const edges = paths.flatMap(path => {
  const skill = lookup(path.id);
  const color = workAreas.find(area => area.id === path.area)!.color;
  return [
    ...path.foundation.map(id => ({ from: lookup(id), to: skill, path: path.id, color })),
    { from: skill, to: lookup(path.area), path: path.id, color },
  ];
});

// Rotate around the vertical axis, then pitch and project onto the screen.
// The labels and the endpoints use the same camera so they stay registered.
export function project(n: MapNode, yaw: number, pitch: number) {
  // Undo the resting perspective first. This keeps the initial positions
  // aligned with the SVG fallback, including the tap targets on small screens.
  const distance = 2;
  const restingScale = (distance + n.z) / distance;
  const x = (n.x - .5) * restingScale, y = (n.y - .5) * restingScale;
  const depth = x * Math.sin(yaw) + n.z * Math.cos(yaw);
  const scale = distance / (distance + depth * Math.cos(pitch) - y * Math.sin(pitch));
  return [
    .5 + (x * Math.cos(yaw) - n.z * Math.sin(yaw)) * scale,
    .5 + (y * Math.cos(pitch) + depth * Math.sin(pitch)) * scale,
    scale,
  ];
}
