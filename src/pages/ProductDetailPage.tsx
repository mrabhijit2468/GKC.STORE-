import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { ProductMedia } from "../components/ProductMedia";
import { QuickViewModal } from "../components/QuickViewModal";
import {
  buildWhatsAppLink,
  formatNPR,
  getDiscountPercent,
} from "../config/storeConfig";
import { useCart } from "../context/CartContext";
import { SAMPLE_PRODUCTS } from "../data/products";
import { Product } from "../types/store";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = useMemo(
    () => SAMPLE_PRODUCTS.find((p) => p.slug === slug),
    [slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColorName, setSelectedColorName] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize("");
    setSelectedColorName("");
    setQuantity(1);
    setValidationError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0F0F0F]">
          Product Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B6966]">
          The item you requested could not be found in the current GKC STORE
          catalog.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#0F0F0F] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const discountPct = getDiscountPercent(
    product.priceNPR,
    product.originalPriceNPR
  );
  const selectedColor = product.colors.find(
    (c) => c.name === selectedColorName
  );
  const activeImage = product.images[activeImageIdx] ?? product.images[0];

  const relatedProducts = SAMPLE_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  )
    .concat(
      SAMPLE_PRODUCTS.filter(
        (p) => p.id !== product.id && p.category !== product.category
      )
    )
    .slice(0, 4);

  const validateSelections = (): boolean => {
    if (!selectedSize) {
      setValidationError("Please choose a size before adding to your bag.");
      return false;
    }
    if (!selectedColor) {
      setValidationError("Please choose a colour before adding to your bag.");
      return false;
    }
    if (product.stock <= 0) {
      setValidationError("This item is currently out of stock.");
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleAddToCart = () => {
    if (!validateSelections() || !selectedColor) return;
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      openCartDrawer: true,
    });
  };

  const handleBuyNow = () => {
    if (!validateSelections() || !selectedColor) return;
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      openCartDrawer: false,
    });
    navigate("/checkout");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-[#6B6966]"
      >
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 hover:text-[#0F0F0F] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Shop All
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#0F0F0F] transition-colors"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate text-[#0F0F0F]">{product.name}</span>
      </nav>

      {/* Main Contiguous PDP Layout */}
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left: Multi-Image Gallery */}
        <div className="lg:col-span-7">
          <div className="border border-[#E5E2DC] bg-[#F5F1EB]">
            <ProductMedia
              src={activeImage?.url ?? ""}
              alt={activeImage?.alt ?? product.name}
              focalClass={activeImage?.focalClass}
              aspectClass="aspect-[4/3]"
            />
            {activeImage?.caption && (
              <div className="border-t border-[#E5E2DC] bg-white px-4 py-2 text-xs text-[#6B6966]">
                View {activeImageIdx + 1} of {product.images.length} ·{" "}
                {activeImage.caption}
              </div>
            )}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-3">
            {product.images.map((img, idx) => {
              const active = idx === activeImageIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}: ${img.caption ?? img.alt}`}
                  className={`border text-left transition-all ${
                    active
                      ? "border-[#0F0F0F] ring-1 ring-[#0F0F0F]"
                      : "border-[#E5E2DC] opacity-75 hover:opacity-100"
                  }`}
                >
                  <ProductMedia
                    src={img.url}
                    alt={img.alt}
                    focalClass={img.focalClass}
                    aspectClass="aspect-[4/3]"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Sticky Purchase Module */}
        <div className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="border border-[#E5E2DC] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6966]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>Sample Item</span>
            </div>

            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-2xl font-medium tabular-nums text-[#0F0F0F]">
                {formatNPR(product.priceNPR)}
              </span>
              {product.originalPriceNPR && (
                <>
                  <span className="font-mono text-base tabular-nums text-[#6B6966] line-through">
                    {formatNPR(product.originalPriceNPR)}
                  </span>
                  {discountPct && (
                    <span className="bg-[#0F0F0F] px-2 py-0.5 font-mono text-xs text-white">
                      Save {discountPct}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4845]">
              {product.description}
            </p>

            {/* Stock Indicator */}
            <div className="mt-4 flex items-center justify-between border-y border-[#E5E2DC] py-3 text-xs">
              <span className="font-medium text-[#0F0F0F]">Availability</span>
              <span className="font-mono tabular-nums text-[#4A4845]">
                {product.stock > 5
                  ? `In Stock (${product.stock} units available)`
                  : product.stock > 0
                  ? `Low Stock (${product.stock} units remaining)`
                  : "Out of Stock"}
              </span>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#0F0F0F]">
                  Select Size <span className="text-[#991B1B]">*</span>
                </span>
                <span className="text-[#6B6966]">
                  {selectedSize ? `Selected: ${selectedSize}` : "Required"}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setValidationError("");
                      }}
                      className={`min-w-[48px] border px-3.5 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                          : "border-[#E5E2DC] bg-white text-[#0F0F0F] hover:border-[#0F0F0F]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Colour Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#0F0F0F]">
                  Select Colour <span className="text-[#991B1B]">*</span>
                </span>
                <span className="text-[#6B6966]">
                  {selectedColorName || "Required"}
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColorName === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorName(color.name);
                        setValidationError("");
                      }}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                        active
                          ? "border-[#0F0F0F] bg-[#F5F1EB] font-medium text-[#0F0F0F]"
                          : "border-[#E5E2DC] bg-white text-[#4A4845] hover:border-[#0F0F0F]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 border border-black/20"
                        style={{ backgroundColor: color.hex }}
                        aria-hidden="true"
                      />
                      <span>{color.name}</span>
                      {active && <Check className="h-3 w-3" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mt-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]">
                Quantity
              </span>
              <div className="mt-2 inline-flex items-center border border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center hover:bg-[#F5F1EB] transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center font-mono text-sm tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={quantity >= product.stock}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center hover:bg-[#F5F1EB] disabled:opacity-40 transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Validation Alert */}
            {validationError && (
              <div
                role="alert"
                className="mt-4 border border-[#991B1B]/30 bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {validationError}
              </div>
            )}

            {/* Primary CTAs */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="border border-[#0F0F0F] bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="bg-[#0F0F0F] px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* WhatsApp Direct Inquiry */}
            <a
              href={buildWhatsAppLink(
                `Hello GKC STORE, I am interested in "${product.name}" (${product.sku}). Is size ${
                  selectedSize || "my size"
                } available?`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 border border-[#E5E2DC] bg-[#F5F1EB]/60 px-4 py-3 text-xs font-medium text-[#0F0F0F] hover:border-[#0F0F0F] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Ask About Size or Availability on WhatsApp
            </a>

            {/* Material, Fit & Kathmandu Delivery Info */}
            <div className="mt-6 space-y-3 border-t border-[#E5E2DC] pt-5 text-xs text-[#4A4845]">
              <div>
                <p className="font-semibold text-[#0F0F0F]">Materials &amp; Care</p>
                <p className="mt-0.5">{product.materialCare}</p>
              </div>
              <div>
                <p className="font-semibold text-[#0F0F0F]">Fit Notes</p>
                <p className="mt-0.5">{product.fitNotes}</p>
              </div>
              <div className="flex items-start gap-2 pt-1">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F0F0F]" />
                <span>
                  Cash on Delivery inside Kathmandu Valley (Rs. 150, free over
                  Rs. 5,000).
                </span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F0F0F]" />
                <span>
                  7-day size exchange at our New Baneshwar studio (unworn with
                  tags).
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-[#E5E2DC] pt-14">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Complete the Silhouette
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F]">
              Related Pieces
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {relatedProducts.map((rel) => (
            <ProductCard
              key={rel.id}
              product={rel}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
