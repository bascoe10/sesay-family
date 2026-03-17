"use client";

import { useRef, useEffect, useState } from "react";
import { TimelineEvent } from "./timeline-event";

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  type?: "birth" | "marriage" | "milestone" | "memorial";
}

interface TimelineProps {
  events: TimelineItem[];
}

export function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {/* Central gradient line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary via-secondary to-primary/20 hidden md:block" />
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary/20 md:hidden" />

      <div className="space-y-12 md:space-y-16">
        {events.map((event, index) => (
          <TimelineEvent key={index} event={event} index={index} />
        ))}
      </div>

      {/* Future placeholder */}
      <div className="relative mt-16 flex items-center justify-center">
        <div className="absolute left-1/2 -translate-x-1/2 h-16 w-0.5 border-l-2 border-dashed border-primary/20 hidden md:block" />
        <div className="absolute left-6 h-16 w-0.5 border-l-2 border-dashed border-primary/20 md:hidden" />
        <div className="relative z-10 mt-16 px-6 py-3 rounded-full bg-background-mid border border-border text-text-muted text-sm">
          The story continues...
        </div>
      </div>
    </div>
  );
}
