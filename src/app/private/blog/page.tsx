import Link from "next/link";
import { PageHeader } from "@/components/shared/page-header";
import { getAllContent } from "@/lib/mdx";
import { BookOpen } from "lucide-react";

export default function BlogPage() {
  const posts = getAllContent("blog");

  return (
    <div className="min-h-screen py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          accent="Family Blog"
          title="Stories & Updates"
          description="Family news, stories, and updates from the Sesay family."
        />
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="h-12 w-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">No blog posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/private/blog/${post.slug}`}
                className="block p-6 rounded-xl bg-background-mid/50 border border-border hover:border-primary/30 transition-all duration-300 group"
              >
                <p className="text-text-muted text-xs mb-2">{post.date}</p>
                <h2 className="text-xl font-bold text-text-primary group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="text-text-secondary text-sm mt-2">{post.description}</p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
