import { PageHeader } from "@/components/shared/page-header";
import { Timeline } from "@/components/timeline/timeline";
import timelineData from "@/content/timeline.json";

type TimelineItem = {
  year: string;
  title: string;
  description: string;
  type?: "birth" | "marriage" | "milestone" | "memorial";
};

export default function TimelinePage() {
  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Timeline"
          title="Our Journey Through Time"
          description="The milestones, memories, and moments that have shaped our family story."
        />
        <Timeline events={timelineData as TimelineItem[]} />
      </div>
    </div>
  );
}
