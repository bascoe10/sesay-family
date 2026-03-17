"use client";

import { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  type NodeTypes,
} from "reactflow";
import "reactflow/dist/style.css";
import { MemberNode } from "./member-node";
import familyData from "@/data/family-tree.json";

export function FullTree() {
  const [searchQuery, setSearchQuery] = useState("");

  const nodeTypes: NodeTypes = useMemo(() => ({ member: MemberNode }), []);

  const nodes: Node[] = useMemo(() => familyData.nodes, []);
  const edges: Edge[] = useMemo(() => familyData.edges, []);

  const filteredNodes = useMemo(() => {
    if (!searchQuery) return nodes;
    const query = searchQuery.toLowerCase();
    return nodes.map((node) => ({
      ...node,
      style: {
        ...node.style,
        opacity: node.data.name.toLowerCase().includes(query) ? 1 : 0.2,
      },
    }));
  }, [nodes, searchQuery]);

  const onInit = useCallback((instance: any) => {
    instance.fitView({ padding: 0.2 });
  }, []);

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

      <ReactFlow
        nodes={filteredNodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onInit={onInit}
        fitView
        minZoom={0.1}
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
