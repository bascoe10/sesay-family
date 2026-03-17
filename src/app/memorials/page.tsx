import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getAllContent } from "@/lib/mdx";

export default function MemorialsPage() {
  const memorials = getAllContent("memorials");

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="In Loving Memory"
          title="Memorials"
          description="Honoring those who have gone before us. Their love and legacy live on in our hearts."
        />

        {memorials.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-secondary">Memorial pages will be added here to honor our loved ones.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {memorials.map((memorial) => (
              <Link
                key={memorial.slug}
                href={`/memorials/${memorial.slug}`}
                className="group p-6 rounded-xl bg-background-mid/30 border border-border hover:border-secondary/30 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-secondary transition-colors">
                  {memorial.title}
                </h3>
                {memorial.description && (
                  <p className="text-text-secondary text-sm">{memorial.description}</p>
                )}
                {memorial.date && (
                  <p className="text-text-muted text-xs mt-3">{memorial.date}</p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
