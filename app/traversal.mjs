/**
 * Return the path found on the undirected, unweighted map, in start-to-goal
 * order. Neighbours follow the order in which the map introduces its edges.
 * @param {readonly {from: number, to: number}[]} edges
 * @param {number} start
 * @param {number} goal
 * @param {"BFS" | "DFS"} method
 * @returns {number[]}
 */
export function findPath(edges, start, goal, method) {
  const neighbours = new Map();
  for (const { from, to } of edges) {
    if (!neighbours.has(from)) neighbours.set(from, []);
    if (!neighbours.has(to)) neighbours.set(to, []);
    neighbours.get(from).push(to);
    neighbours.get(to).push(from);
  }
  const parent = new Map();
  const pending = [[start, start]];
  let head = 0;
  while (head < pending.length) {
    // BFS takes the oldest entry. DFS takes the newest, so push neighbours
    // in reverse order to explore the same first neighbour with either method.
    const [vertex, previous] = method === "BFS" ? pending[head++] : pending.pop();
    if (parent.has(vertex)) continue;
    parent.set(vertex, previous);
    if (vertex === goal) {
      const path = [goal];
      for (let v = goal; v !== start; ) {
        v = parent.get(v);
        path.push(v);
      }
      return path.reverse();
    }
    const next = neighbours.get(vertex) ?? [];
    for (const other of method === "DFS" ? next.toReversed() : next) {
      if (!parent.has(other)) pending.push([other, vertex]);
    }
  }
  return [];
}
