import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Product } from "@/data/products";
import { getWhatsAppEnquiryUrl } from "@/config/site";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercent = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );
  const whatsappUrl = getWhatsAppEnquiryUrl(
    product.name,
    product.price,
    product.packSize
  );

  return (
    <article className="group flex flex-col border border-stone-200 bg-white transition-colors duration-200 hover:border-stone-400">
      {/* Sharp Image Frame */}
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/4] w-full overflow-hidden bg-ayurved-ivory"
      >
        <Image
          src={product.image}
          alt={`${product.name} - ${product.packSize}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-103"
        />

        {discountPercent > 0 && (
          <span className="absolute left-0 top-3 bg-ayurved-maroon px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
            Save {discountPercent}%
          </span>
        )}
      </Link>

      {/* Minimal Content Block */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-ayurved-muted">
          {product.packSize}
        </p>

        <Link href={`/product/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-serif text-[16px] font-semibold leading-snug text-ayurved-ink transition-colors group-hover:text-ayurved-maroon line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Price Row */}
        <div className="mt-auto pt-3 flex items-baseline gap-2">
          <span className="text-base font-semibold text-ayurved-ink">
            ₹{product.price}
          </span>
          {product.mrp > product.price && (
            <span className="text-xs text-stone-400 line-through">
              ₹{product.mrp}
            </span>
          )}
        </div>

        {/* Sharp Action Bar */}
        <div className="mt-3.5 grid grid-cols-2 border-t border-stone-200 pt-3 gap-2">
          <Link
            href={`/product/${product.slug}`}
            className="flex items-center justify-center border border-stone-300 py-2 text-[11px] font-semibold uppercase tracking-wider text-ayurved-ink transition-colors hover:border-ayurved-ink hover:bg-stone-50"
          >
            View
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 bg-ayurved-maroon py-2 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-ayurved-maroon-dark"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}