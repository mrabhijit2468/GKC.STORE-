import { Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { formatNPR, getDiscountPercent } from "../config/storeConfig";
import { Product } from "../types/store";
import { ProductMedia } from "./ProductMedia";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const primaryImg = product.images[0];
  const discountPct = getDiscountPercent(
    product.priceNPR,
    product.originalPriceNPR
  );

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-[#F5F1EB]">
        <Link
          to={`/product/${product.slug}`}
          className="block"
          aria-label={`View ${product.name}`}
        >
          <ProductMedia
            src={primaryImg?.url ?? ""}
            alt={primaryImg?.alt ?? product.name}
            focalClass={`${primaryImg?.focalClass ?? ""} group-hover:scale-[1.03]`}
            aspectClass="aspect-[4/3]"
          />
        </Link>

        {/* Quiet corner editorial tag (at most 1) */}
        {(discountPct || product.isNewArrival) && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#0F0F0F] px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-white">
            {discountPct ? `Save ${discountPct}%` : "New"}
          </span>
        )}

        {/* Quick View trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-[#E5E2DC] bg-white/95 px-3 py-1.5 text-xs font-medium text-[#0F0F0F] opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 hover:bg-[#0F0F0F] hover:text-white hover:border-[#0F0F0F] transition-all duration-200"
        >
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </button>
      </div>

      {/* Metadata: clean unboxed text with typographic separators */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#6B6966]">
            <span>{product.category}</span>
            <span className="tabular-nums">
              {product.stock > 5
                ? "In Stock"
                : product.stock > 0
                ? `${product.stock} Left`
                : "Out of Stock"}
            </span>
          </div>

          <h3 className="mt-1 text-base font-medium leading-snug text-[#0F0F0F]">
            <Link
              to={`/product/${product.slug}`}
              className="hover:underline underline-offset-4"
            >
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="mt-2 flex items-baseline gap-2.5">
          <span className="font-mono text-sm font-medium tabular-nums text-[#0F0F0F]">
            {formatNPR(product.priceNPR)}
          </span>
          {product.originalPriceNPR && (
            <span className="font-mono text-xs tabular-nums text-[#6B6966] line-through">
              {formatNPR(product.originalPriceNPR)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
