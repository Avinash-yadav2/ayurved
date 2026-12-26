import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Leaf,
  ChevronRight,
} from "lucide-react";
import { PRODUCTS, getProductBySlug, getSuggestedProducts } from "@/data/products";
import { SITE_CONFIG, getWhatsAppEnquiryUrl, getCallUrl } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} (${product.packSize})`,
    description: `${product.shortDescription} Price: ₹${product.price}. AYUSH certified. Call or WhatsApp ${SITE_CONFIG.phoneRaw} to order.`,
    openGraph: {
      title: `${product.name} | ${SITE_CONFIG.name}`,
      description: product.shortDescription,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const suggestedProducts = getSuggestedProducts(product, 4);
  const discountPercent = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
  const whatsappUrl = getWhatsAppEnquiryUrl(
    product.name,
    product.price,
    product.packSize
  );
  const callUrl = getCallUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: `${SITE_CONFIG.baseUrl}${product.image}`,
        sku: product.id,
        brand: { "@type": "Brand", name: SITE_CONFIG.name },
        offers: {
          "@type": "Offer",
          url: `${SITE_CONFIG.baseUrl}/product/${product.slug}`,
          priceCurrency: "INR",
          price: product.price,
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.baseUrl },
          { "@type": "ListItem", position: 2, name: "Products", item: `${SITE_CONFIG.baseUrl}/product` },
          { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_CONFIG.baseUrl}/product/${product.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="border-b border-stone-200 bg-ayurved-ivory/50">
        <ol className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-xs text-ayurved-muted sm:px-6 lg:px-8">
          <li>
            <Link href="/" className="hover:text-ayurved-maroon">Home</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li>
            <Link href="/product" className="hover:text-ayurved-maroon">Products</Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li>
            <Link
              href={`/product?category=${product.categorySlug}`}
              className="hover:text-ayurved-maroon"
            >
              {product.category}
            </Link>
          </li>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <li className="font-medium text-ayurved-ink truncate">{product.name}</li>
        </ol>
      </nav>

      {/* Main Product Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Sharp Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/4] w-full overflow-hidden border border-stone-200 bg-ayurved-ivory">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {discountPercent > 0 && (
                <span className="absolute left-0 top-4 bg-ayurved-maroon px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white">
                  Save {discountPercent}%
                </span>
              )}
            </div>
          </div>

          {/* Right: Clean Details & Direct Enquiry */}
          <div className="lg:col-span-6 flex flex-col">
            <Link
              href={`/product?category=${product.categorySlug}`}
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ayurved-gold hover:underline"
            >
              {product.category}
            </Link>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ayurved-ink">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-ayurved-muted">{product.subtitle}</p>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3 border-y border-stone-200 py-4">
              <span className="text-2xl font-semibold text-ayurved-ink">
                ₹{product.price}
              </span>
              {product.mrp > product.price && (
                <span className="text-sm text-stone-400 line-through">
                  ₹{product.mrp}
                </span>
              )}
              <span className="ml-auto text-xs font-medium uppercase tracking-wider text-ayurved-muted">
                {product.packSize}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ayurved-ink/90">
              {product.description}
            </p>

            {/* Direct Enquiry Buttons (WhatsApp + Call 9473521779) */}
            <div className="mt-7 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-700 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-emerald-800"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={callUrl}
                  className="inline-flex items-center justify-center gap-2 bg-ayurved-maroon px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-ayurved-maroon-dark"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneRaw}</span>
                </a>
              </div>
              <p className="text-xs text-ayurved-muted">
                For bulk orders or Vaidya guidance, call us directly at{" "}
                <strong className="text-ayurved-ink">{SITE_CONFIG.phoneDisplay}</strong>.
              </p>
            </div>

            {/* Minimal Trust Row */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-stone-200 pt-5 text-xs text-ayurved-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-ayurved-maroon shrink-0" />
                <span>AYUSH & GMP Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-ayurved-maroon shrink-0" />
                <span>100% Pure Classical Herbs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits, Ingredients & Dosage */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-stone-200 pt-10 md:grid-cols-3">
          <div className="border border-stone-200 p-6">
            <h2 className="font-serif text-base font-bold uppercase tracking-wider text-ayurved-ink">
              Key Benefits
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ayurved-muted list-disc pl-4">
              {product.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="border border-stone-200 p-6">
            <h2 className="font-serif text-base font-bold uppercase tracking-wider text-ayurved-ink">
              Key Ingredients
            </h2>
            <ul className="mt-4 space-y-1.5 text-sm text-ayurved-muted list-disc pl-4">
              {product.keyIngredients.map((ing) => (
                <li key={ing}>{ing}</li>
              ))}
            </ul>
          </div>

          <div className="border border-stone-200 p-6">
            <h2 className="font-serif text-base font-bold uppercase tracking-wider text-ayurved-ink">
              Recommended Dosage
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ayurved-muted">
              {product.dosage}
            </p>
          </div>
        </div>

        {/* Suggested Products (4-Column Row) */}
        <div className="mt-16 border-t border-stone-200 pt-12">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ayurved-gold">
                Recommended For You
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold uppercase tracking-wide text-ayurved-ink">
                Suggested Products
              </h2>
            </div>
            <Link
              href="/product"
              className="text-xs font-semibold uppercase tracking-wider text-ayurved-maroon hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {suggestedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}