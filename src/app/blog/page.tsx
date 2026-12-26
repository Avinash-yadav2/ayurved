import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Ayurveda Guide & Wellness Blog",
  description:
    "Read Vaidya-reviewed articles on classical Ayurveda, Himalayan Shilajit purity, immunity rituals, joint care, and holistic herbal wellness.",
};

export default function BlogListingPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="border-b border-stone-200 bg-ayurved-ivory/60 py-12 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
            Ayurveda Knowledge Desk
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
            Ayurveda Guide &amp; Articles
          </h1>
          <div className="mx-auto mt-3 h-[1.5px] w-12 bg-ayurved-maroon" />
          <p className="mt-3 text-sm text-ayurved-muted">
            Practical, authentic insights rooted in classical Ayurvedic texts for modern daily health.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col border border-stone-200 bg-white transition-colors hover:border-stone-400"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-ayurved-ivory"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-103"
                />
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-ayurved-muted">
                  <span className="text-ayurved-gold">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>

                <Link href={`/blog/${post.slug}`} className="mt-2.5 block">
                  <h2 className="font-serif text-lg font-bold leading-snug text-ayurved-ink transition-colors group-hover:text-ayurved-maroon">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-2.5 text-sm leading-relaxed text-ayurved-muted line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-5 border-t border-stone-100 flex items-center justify-between text-xs">
                  <time dateTime={post.publishedAt} className="text-stone-400">
                    {post.publishedAt}
                  </time>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-ayurved-maroon hover:underline"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}