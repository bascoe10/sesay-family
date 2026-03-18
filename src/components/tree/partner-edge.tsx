"use client";

import { memo } from "react";
import { getBezierPath, type EdgeProps } from "reactflow";

function PartnerEdgeComponent({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
}: EdgeProps) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <path
      id={id}
      d={edgePath}
      fill="none"
      stroke="#f59e0b"
      strokeWidth={2}
      strokeDasharray="6 4"
      style={style}
    />
  );
}

export const PartnerEdge = memo(PartnerEdgeComponent);
