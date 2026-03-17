"use client";

export function CompactTree() {
  return (
    <div className="flex flex-col items-center gap-6">
      {/* Parents */}
      <div className="flex items-center gap-8 md:gap-16">
        <div className="text-center">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center mx-auto mb-3 animate-glow">
            <span className="text-2xl md:text-3xl font-extrabold text-primary/40">A</span>
          </div>
          <p className="text-text-primary font-bold">Abass Sesay</p>
          <p className="text-text-muted text-sm">Father</p>
        </div>

        {/* Connection line */}
        <div className="h-0.5 w-12 md:w-24 bg-gradient-to-r from-primary/50 to-secondary/50 animate-shimmer bg-[length:200%_100%]" />

        <div className="text-center">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 border-2 border-secondary/30 flex items-center justify-center mx-auto mb-3 animate-glow">
            <span className="text-2xl md:text-3xl font-extrabold text-secondary/40">A</span>
          </div>
          <p className="text-text-primary font-bold">Adama Sesay (née Cherif)</p>
          <p className="text-text-muted text-sm">Mother</p>
        </div>
      </div>

      {/* Vertical connector */}
      <div className="h-10 w-0.5 bg-gradient-to-b from-secondary/50 to-accent/50" />

      {/* Child */}
      <div className="text-center">
        <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 border-2 border-accent/30 flex items-center justify-center mx-auto mb-3 animate-glow">
          <span className="text-2xl md:text-3xl font-extrabold text-accent/40">A</span>
        </div>
        <p className="text-text-primary font-bold">Ayah Mayillah Sesay</p>
        <p className="text-text-muted text-sm">Daughter</p>
      </div>
    </div>
  );
}
