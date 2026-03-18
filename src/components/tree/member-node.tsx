"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "reactflow";

interface MemberData {
  name: string;
  gender?: "M" | "F" | "U";
  birthDate?: string;
  deathDate?: string;
  deceased?: boolean;
  photo?: string;
  isImmediate?: boolean;
}

function MemberNodeComponent({ data }: NodeProps<MemberData>) {
  const isDeceased = data.deceased || !!data.deathDate;

  const borderColor = data.isImmediate
    ? "border-primary"
    : data.gender === "F"
    ? "border-pink-400/60"
    : data.gender === "M"
    ? "border-blue-400/60"
    : "border-gray-400/40";

  const accentColor =
    data.gender === "F"
      ? "bg-pink-400"
      : data.gender === "M"
      ? "bg-blue-400"
      : "bg-gray-400";

  const initial = data.name.charAt(0).toUpperCase();

  return (
    <>
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-primary/50 !border-none !w-2 !h-2"
      />
      <div
        className={`relative flex items-center gap-3 px-4 py-3 rounded-xl bg-background-mid border-2 ${borderColor} min-w-[160px] transition-all hover:shadow-lg hover:shadow-primary/10 ${
          data.isImmediate ? "animate-glow" : ""
        } ${isDeceased ? "opacity-70" : ""}`}
      >
        {/* Gender accent bar */}
        <div
          className={`absolute left-0 top-2 bottom-2 w-1 rounded-full ${accentColor} ${
            isDeceased ? "opacity-40" : "opacity-60"
          }`}
        />

        {/* Initial circle */}
        <div
          className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold ${
            data.gender === "F"
              ? "bg-pink-400/15 text-pink-300"
              : data.gender === "M"
              ? "bg-blue-400/15 text-blue-300"
              : "bg-gray-400/15 text-gray-300"
          }`}
        >
          {initial}
        </div>

        <div className="min-w-0">
          <p className="text-text-primary font-bold text-sm leading-tight truncate max-w-[140px]">
            {data.name}
          </p>
          {(data.birthDate || isDeceased) && (
            <p className="text-text-muted text-xs mt-0.5">
              {data.birthDate && (
                <span>
                  b. {new Date(data.birthDate).getFullYear()}
                </span>
              )}
              {data.deathDate && (
                <span>
                  {data.birthDate ? " — " : ""}d.{" "}
                  {new Date(data.deathDate).getFullYear()}
                </span>
              )}
              {isDeceased && !data.deathDate && (
                <span>{data.birthDate ? " · " : ""}deceased</span>
              )}
            </p>
          )}
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-primary/50 !border-none !w-2 !h-2"
      />
    </>
  );
}

export const MemberNode = memo(MemberNodeComponent);
