import dagre from "dagre";
import type { Node, Edge } from "reactflow";

const NODE_WIDTH = 180;
const NODE_HEIGHT = 80;

export function layoutFamilyTree(
  rawNodes: Array<{ id: string; data: Record<string, unknown> }>,
  rawEdges: Array<{ id: string; source: string; target: string; type: string }>
): { nodes: Node[]; edges: Edge[] } {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({
    rankdir: "TB",
    ranksep: 150,
    nodesep: 80,
    edgesep: 40,
  });

  // Add all nodes to the graph
  for (const node of rawNodes) {
    g.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  }

  // Only add child edges to dagre for hierarchical layout
  // Partner edges are excluded — they'll be rendered but don't affect layout
  for (const edge of rawEdges) {
    if (edge.type === "child") {
      g.setEdge(edge.source, edge.target);
    }
  }

  dagre.layout(g);

  // Build positioned nodes
  const nodes: Node[] = rawNodes.map((raw) => {
    const pos = g.node(raw.id);
    return {
      id: raw.id,
      type: "member",
      position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
      data: raw.data,
    };
  });

  // Build edges with type metadata for styling
  const edges: Edge[] = rawEdges.map((raw) => ({
    id: raw.id,
    source: raw.source,
    target: raw.target,
    type: raw.type === "partner" ? "partner" : "smoothstep",
    animated: false,
    style:
      raw.type === "partner"
        ? { stroke: "#f59e0b", strokeWidth: 2, strokeDasharray: "6 4" }
        : { stroke: "#60a5fa", strokeWidth: 1.5 },
  }));

  return { nodes, edges };
}
