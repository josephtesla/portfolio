import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Godwin Joseph",
  description:
    "Writing on distributed systems, backend engineering, and applied AI.",
};

export default function BlogPage() {
  return (
    <main id="main" className="mx-auto min-h-svh w-full max-w-3xl px-6 pt-32 pb-24">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
        <span className="text-accent">07</span>
        {" — Writing"}
      </p>
      <h1 className="mt-5 font-display text-4xl leading-none md:text-6xl">Blog</h1>
      <div className="mt-10 h-px w-full bg-line" />

      <div className="mt-14 flex flex-col gap-10">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block border border-line p-8 transition-colors duration-300 hover:border-accent/40 md:p-10"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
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
            <h2 className="mt-4 font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-accent md:text-3xl">
              {post.title}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{post.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
