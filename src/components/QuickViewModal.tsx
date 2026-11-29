import { useEffect, useState } from "react";
import { ArrowRight, Check, Minus, Plus, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { formatNPR, getDiscountPercent } from "../config/storeConfig";
import { useCart } from "../context/CartContext";
import { Product } from "../types/store";
import { ProductMedia } from "./ProductMedia";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColorName, setSelectedColorName] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>("");

  useEffect(() => {
    setSelectedSize("");
    setSelectedColorName("");
    setQuantity(1);
    setValidationError("");
  }, [product?.id]);

  if (!product) return null;

  const discountPct = getDiscountPercent(
    product.priceNPR,
    product.originalPriceNPR
  );
  const selectedColor = product.colors.find(
    (c) => c.name === selectedColorName
  );

  const validateSelection = (): boolean => {
    if (!selectedSize) {
      setValidationError("Please select a size before continuing.");
      return false;
    }
    if (!selectedColor) {
      setValidationError("Please select a colour before continuing.");
      return false;
    }
    setValidationError("");
    return true;
  };

  const handleAddToCart = () => {
    if (!validateSelection() || !selectedColor) return;
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      openCartDrawer: true,
    });
    onClose();
  };

  const handleBuyNow = () => {
    if (!validateSelection() || !selectedColor) return;
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      openCartDrawer: false,
    });
    onClose();
    navigate("/checkout");
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 grid w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border border-[#E5E2DC] md:grid-cols-2 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center bg-white/90 border border-[#E5E2DC] text-[#0F0F0F] hover:bg-[#0F0F0F] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image */}
        <div className="bg-[#F5F1EB]">
          <ProductMedia
            src={product.images[0]?.url ?? ""}
            alt={product.name}
            focalClass={product.images[0]?.focalClass}
            aspectClass="aspect-[4/3] md:h-full md:aspect-auto"
            className="h-full"
          />
        </div>

        {/* Right Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#6B6966]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>Sample Inventory</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-1.5 font-serif text-2xl font-semibold text-[#0F0F0F]"
            >
              {product.name}
            </h2>

            <div className="mt-2.5 flex items-baseline gap-3">
              <span className="font-mono text-lg font-medium tabular-nums text-[#0F0F0F]">
                {formatNPR(product.priceNPR)}
              </span>
              {product.originalPriceNPR && (
                <>
                  <span className="font-mono text-sm tabular-nums text-[#6B6966] line-through">
                    {formatNPR(product.originalPriceNPR)}
                  </span>
                  {discountPct && (
                    <span className="text-xs font-mono text-[#0F0F0F]">
                      -{discountPct}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A4845]">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-wider text-[#0F0F0F]">
                  Size
                </span>
                <span className="text-[#6B6966]">
                  {selectedSize ? `Selected: ${selectedSize}` : "Select size"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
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
                      className={`min-w-[44px] border px-3 py-2 text-xs font-medium transition-colors ${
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

            {/* Color Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-wider text-[#0F0F0F]">
                  Colour
                </span>
                <span className="text-[#6B6966]">
                  {selectedColorName || "Select colour"}
                </span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5">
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
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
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

            {/* Quantity */}
            <div className="mt-5 flex items-center justify-between">
              <div className="inline-flex items-center border border-[#E5E2DC]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F1EB]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-10 text-center font-mono text-xs tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F1EB]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <span className="text-xs text-[#6B6966] tabular-nums">
                {product.stock} in stock
              </span>
            </div>

            {validationError && (
              <p
                role="alert"
                className="mt-3 border border-[#991B1B]/30 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]"
              >
                {validationError}
              </p>
            )}
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="border border-[#0F0F0F] bg-white px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
              >
                Add to Cart
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="bg-[#0F0F0F] px-4 py-3 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Buy Now
              </button>
            </div>

            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="inline-flex w-full items-center justify-center gap-1.5 pt-2 text-xs font-medium text-[#4A4845] hover:text-[#0F0F0F]"
            >
              View Full Product Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
