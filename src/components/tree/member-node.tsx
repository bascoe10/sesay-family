"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "reactflow";

interface MemberData {
  name: string;
  gender?: "M" | "F";
  birthDate?: string;
  deathDate?: string;
  photo?: string;
  isImmediate?: boolean;
}

function MemberNodeComponent({ data }: NodeProps<MemberData>) {
  const borderColor = data.isImmediate
    ? "border-primary"
    : data.gender === "F"
    ? "border-secondary/40"
    : "border-primary/40";

  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-primary/50 !border-none !w-2 !h-2" />
      <div
        className={`px-4 py-3 rounded-xl bg-background-mid border-2 ${borderColor} min-w-[140px] text-center transition-all hover:shadow-lg hover:shadow-primary/10 ${
          data.isImmediate ? "animate-glow" : ""
        }`}
      >
        <p className="text-text-primary font-bold text-sm">{data.name}</p>
        {data.birthDate && (
          <p className="text-text-muted text-xs mt-1">
            {data.birthDate}
            {data.deathDate ? ` — ${data.deathDate}` : ""}
          </p>
        )}
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-primary/50 !border-none !w-2 !h-2" />
    </>
  );
}

export const MemberNode = memo(MemberNodeComponent);
