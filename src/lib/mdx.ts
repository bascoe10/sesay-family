import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDir = path.join(process.cwd(), "src/content");

export interface ContentMeta {
  slug: string;
  title: string;
  date: string;
  description?: string;
  image?: string;
  category?: string;
  [key: string]: unknown;
}

export function getContentSlugs(type: "blog" | "recipes" | "memorials"): string[] {
  const dir = path.join(contentDir, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getContentBySlug(type: "blog" | "recipes" | "memorials", slug: string) {
  const filePath = path.join(contentDir, type, `${slug}.mdx`);
  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);
  return { meta: { slug, ...data } as ContentMeta, content };
}

export function getAllContent(type: "blog" | "recipes" | "memorials"): ContentMeta[] {
  const slugs = getContentSlugs(type);
  return slugs
    .map((slug) => getContentBySlug(type, slug).meta)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
