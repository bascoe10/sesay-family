import { PageHeader } from "@/components/shared/page-header";
import { FullTree } from "@/components/tree/full-tree";

export default function TreePage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Family Tree"
          title="Our Roots Run Deep"
          description="Explore 60+ family members across 5+ generations. Zoom, pan, and search to discover connections."
        />
      </div>
      <div className="mx-auto max-w-[95vw] px-4 relative">
        <FullTree />
      </div>
    </div>
  );
}
