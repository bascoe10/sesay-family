"use client";

import { useRef, useEffect, useState } from "react";

interface TimelineEventProps {
  event: {
    year: string;
    title: string;
    description: string;
    type?: "birth" | "marriage" | "milestone" | "memorial";
  };
  index: number;
}

const typeColors = {
  birth: "bg-accent",
  marriage: "bg-secondary",
  milestone: "bg-primary",
  memorial: "bg-text-muted",
};

export function TimelineEvent({ event, index }: TimelineEventProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const isLeft = index % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const dotColor = typeColors[event.type || "milestone"];

  return (
    <div
      ref={ref}
      className={`relative flex items-start transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Mobile layout (always left-aligned) */}
      <div className="md:hidden flex gap-4 pl-6">
        <div className="relative">
          <div className={`absolute left-[-18px] top-2 h-3 w-3 rounded-full ${dotColor} ring-4 ring-background-deep shadow-lg shadow-primary/20`} />
        </div>
        <div className="flex-1 p-5 rounded-xl bg-background-mid/50 border border-border">
          <span className="text-primary text-xs font-bold uppercase tracking-widest">{event.year}</span>
          <h3 className="text-lg font-bold text-text-primary mt-1">{event.title}</h3>
          <p className="text-text-secondary text-sm mt-2">{event.description}</p>
        </div>
      </div>

      {/* Desktop layout (alternating) */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8 w-full items-start">
        {/* Left content */}
        <div className={isLeft ? "text-right" : ""}>
          {isLeft && (
            <div className="p-5 rounded-xl bg-background-mid/50 border border-border inline-block text-left">
              <span className="text-primary text-xs font-bold uppercase tracking-widest">{event.year}</span>
              <h3 className="text-lg font-bold text-text-primary mt-1">{event.title}</h3>
              <p className="text-text-secondary text-sm mt-2">{event.description}</p>
            </div>
          )}
        </div>

        {/* Center dot */}
        <div className="relative flex justify-center">
          <div className={`h-4 w-4 rounded-full ${dotColor} ring-4 ring-background-deep shadow-lg shadow-primary/20 mt-6`} />
        </div>

        {/* Right content */}
        <div>
          {!isLeft && (
            <div className="p-5 rounded-xl bg-background-mid/50 border border-border inline-block">
              <span className="text-primary text-xs font-bold uppercase tracking-widest">{event.year}</span>
              <h3 className="text-lg font-bold text-text-primary mt-1">{event.title}</h3>
              <p className="text-text-secondary text-sm mt-2">{event.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
