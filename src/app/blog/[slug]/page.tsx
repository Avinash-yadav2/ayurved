import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowRight, Phone } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { SITE_CONFIG, getCallUrl } from "@/config/site";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_CONFIG.baseUrl}${post.image}`,
        datePublished: post.publishedAt,
        author: { "@type": "Organization", name: SITE_CONFIG.name },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          logo: { "@type": "ImageObject", url: `${SITE_CONFIG.baseUrl}/logo.png` },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.baseUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.baseUrl}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_CONFIG.baseUrl}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="border-b border-stone-200 bg-ayurved-ivory/50">
        <ol className="mx-auto flex max-w-4xl items-center gap-1.5 px-4 py-3 text-xs text-ayurved-muted sm:px-6">
          <li>
            <Link href="/" className="hover:text-ayurved-maroon">Home</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li>
            <Link href="/blog" className="hover:text-ayurved-maroon">Ayurveda Guide</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li className="font-medium text-ayurved-ink truncate">{post.title}</li>
        </ol>
      </nav>

      {/* Article Body */}
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-ayurved-muted">
          <span className="font-semibold text-ayurved-gold">{post.category}</span>
          <span>•</span>
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight text-ayurved-ink">
          {post.title}
        </h1>
        <p className="mt-3 text-base text-ayurved-muted">{post.excerpt}</p>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden border border-stone-200 bg-ayurved-ivory">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-bold text-ayurved-ink">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm sm:text-[15px] leading-relaxed text-ayurved-ink/90">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Related Formulation CTA */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border border-stone-200 bg-ayurved-ivory p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ayurved-gold">
              Recommended Formulation
            </p>
            <p className="mt-1 font-serif text-lg font-bold text-ayurved-ink">
              {post.relatedProductName}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href={`/product/${post.relatedProductSlug}`}
              className="inline-flex items-center gap-2 bg-ayurved-maroon px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-ayurved-maroon-dark"
            >
              <span>View Product</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <a
              href={getCallUrl()}
              className="inline-flex items-center gap-2 border border-ayurved-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-ayurved-ink hover:bg-ayurved-ink hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {SITE_CONFIG.phoneRaw}</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}