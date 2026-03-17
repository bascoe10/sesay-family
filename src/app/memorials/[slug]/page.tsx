import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { PageHeader } from "@/components/shared/page-header";
import { getContentBySlug, getContentSlugs } from "@/lib/mdx";

export function generateStaticParams() {
  return getContentSlugs("memorials").map((slug) => ({ slug }));
}

export default async function MemorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  try {
    const { meta, content } = getContentBySlug("memorials", slug);
    return (
      <div className="min-h-screen py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <PageHeader
            accent="In Loving Memory"
            title={meta.title}
            description={meta.description}
          />
          <article className="prose prose-invert prose-blue max-w-none [&_p]:text-text-secondary [&_h2]:text-text-primary [&_h3]:text-text-primary [&_a]:text-primary [&_strong]:text-text-primary [&_li]:text-text-secondary">
            <MDXRemote source={content} />
          </article>
        </div>
      </div>
    );
  } catch {
    notFound();
  }
}
