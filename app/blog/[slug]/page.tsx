import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts, type BlogBlock } from "@/lib/blog";
import { site } from "@/lib/data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — ${site.name}`,
    description: post.description,
  };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-14 font-display text-2xl leading-tight md:text-3xl">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mt-10 font-display text-xl leading-tight md:text-2xl">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="mt-6 space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-4 leading-relaxed text-muted">
              <span aria-hidden="true" className="mt-2.5 h-px w-5 shrink-0 bg-accent/60" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="mt-6 overflow-x-auto border border-line bg-surface p-6">
          <code className="font-mono text-[13px] leading-relaxed text-ink/90">
            {block.code}
          </code>
        </pre>
      );
    default:
      return <p className="mt-6 leading-relaxed text-ink/85">{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <main id="main" className="mx-auto min-h-svh w-full max-w-3xl px-6 pt-32 pb-24">
      <Link
        href="/blog"
        className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ink"
      >
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1">
          ←
        </span>
        All posts
      </Link>

      <h1 className="mt-8 font-display text-3xl leading-tight md:text-5xl">
        {post.title}
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <time dateTime={post.date}>
          {new Date(post.date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <span className="text-line">/</span>
        <span>{post.readingTime}</span>
      </div>

      <div className="mt-8 h-px w-full bg-line" />

      <article className="text-base md:text-lg">
        {post.blocks.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </article>

      <div className="mt-16 flex flex-wrap gap-2 border-t border-line pt-8">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </main>
  );
}
