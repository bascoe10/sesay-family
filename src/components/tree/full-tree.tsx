"use client";

import { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type NodeTypes,
  type EdgeTypes,
} from "reactflow";
import "reactflow/dist/style.css";
import { MemberNode } from "./member-node";
import { PartnerEdge } from "./partner-edge";
import { layoutFamilyTree } from "@/lib/layout-tree";
import familyData from "@/data/family-tree.json";

export function FullTree() {
  const [searchQuery, setSearchQuery] = useState("");

  const nodeTypes: NodeTypes = useMemo(() => ({ member: MemberNode }), []);
  const edgeTypes: EdgeTypes = useMemo(() => ({ partner: PartnerEdge }), []);

  const { nodes: layoutNodes, edges } = useMemo(
    () => layoutFamilyTree(familyData.nodes, familyData.edges),
    []
  );

  const filteredNodes = useMemo(() => {
    if (!searchQuery) return layoutNodes;
    const query = searchQuery.toLowerCase();
    return layoutNodes.map((node) => ({
      ...node,
      style: {
        ...node.style,
        opacity: (node.data as { name: string }).name
          .toLowerCase()
          .includes(query)
          ? 1
          : 0.15,
      },
    }));
  }, [layoutNodes, searchQuery]);

  const onInit = useCallback((instance: any) => {
    // Center on START node (Abass Sesay - immediate family)
    const startNode = layoutNodes.find((n) => n.id === "START");
    if (startNode) {
      instance.setCenter(
        startNode.position.x + 90,
        startNode.position.y + 40,
        { zoom: 0.8, duration: 500 }
      );
    } else {
      instance.fitView({ padding: 0.2 });
    }
  }, [layoutNodes]);

  return (
    <div className="h-[calc(100vh-8rem)] w-full rounded-xl overflow-hidden border border-border bg-background-deep">
      {/* Search bar */}
      <div className="absolute top-4 left-4 z-10">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search family members..."
          className="px-4 py-2 rounded-lg bg-background-mid/90 backdrop-blur border border-border text-text-primary placeholder:text-text-muted text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 w-64"
        />
      </div>

      {/* Legend */}
      <div className="absolute top-4 right-4 z-10 flex gap-4 px-4 py-2 rounded-lg bg-background-mid/90 backdrop-blur border border-border text-xs text-text-muted">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-blue-400 rounded" /> Parent-Child
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-amber-400 rounded" style={{ backgroundImage: "repeating-linear-gradient(90deg, #f59e0b 0, #f59e0b 4px, transparent 4px, transparent 7px)" }} /> Partner
        </span>
      </div>

      <ReactFlow
        nodes={filteredNodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onInit={onInit}
        minZoom={0.05}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#ffffff08" gap={24} />
        <Controls className="!bg-background-mid !border-border !rounded-lg [&>button]:!bg-background-mid [&>button]:!border-border [&>button]:!text-text-secondary [&>button:hover]:!bg-background-accent" />
        <MiniMap
          className="!bg-background-mid !border-border !rounded-lg"
          nodeColor="#60a5fa40"
          maskColor="#0c122280"
        />
      </ReactFlow>
    </div>
  );
}
