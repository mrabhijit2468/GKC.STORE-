import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { formatNPR, STORE_CONFIG } from "../config/storeConfig";
import { useCart } from "../context/CartContext";
import { ProductMedia } from "./ProductMedia";

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotalNPR,
    deliveryFeeNPR,
    totalNPR,
    freeDeliveryRemainingNPR,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();
  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
    >
      <div
        className="fixed inset-0"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white border-l border-[#E5E2DC] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E2DC] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#0F0F0F]" />
            <h2 className="font-serif text-xl font-semibold text-[#0F0F0F]">
              Shopping Bag ({itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shopping bag"
            className="p-1.5 text-[#6B6966] hover:text-[#0F0F0F] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Kathmandu Valley Delivery Meter */}
        {items.length > 0 && (
          <div className="border-b border-[#E5E2DC] bg-[#F5F1EB] px-6 py-3 text-xs text-[#4A4845]">
            {freeDeliveryRemainingNPR === 0 ? (
              <p className="font-medium text-[#0F0F0F]">
                Complimentary Kathmandu Valley delivery unlocked.
              </p>
            ) : (
              <p>
                Add{" "}
                <span className="font-mono font-medium text-[#0F0F0F]">
                  {formatNPR(freeDeliveryRemainingNPR)}
                </span>{" "}
                more for free Kathmandu Valley delivery (orders over{" "}
                {formatNPR(STORE_CONFIG.delivery.freeKathmanduThresholdNPR)}).
              </p>
            )}
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center bg-[#F5F1EB] text-[#6B6966]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 font-serif text-xl font-semibold text-[#0F0F0F]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#6B6966]">
                Explore contemporary tailoring, footwear, and everyday
                essentials curated in Kathmandu.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 bg-[#0F0F0F] px-6 py-3 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5E2DC]">
              {items.map((item) => (
                <li key={item.cartItemId} className="flex gap-4 py-4">
                  <Link
                    to={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="w-20 shrink-0"
                  >
                    <ProductMedia
                      src={item.imageUrl}
                      alt={item.name}
                      focalClass={item.imageFocalClass}
                      aspectClass="aspect-[3/4]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium text-[#0F0F0F] hover:underline line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartItemId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#6B6966] hover:text-[#0F0F0F] p-1 shrink-0"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-1 flex items-center gap-2 text-xs text-[#6B6966]">
                        <span>Size: {item.selectedSize}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="inline-block h-2.5 w-2.5 border border-black/20"
                            style={{ backgroundColor: item.selectedColorHex }}
                            aria-hidden="true"
                          />
                          {item.selectedColor}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center border border-[#E5E2DC]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.cartItemId, item.quantity + 1)
                          }
                          disabled={item.quantity >= item.maxStock}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center text-[#0F0F0F] hover:bg-[#F5F1EB] disabled:opacity-40 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="font-mono text-sm font-medium tabular-nums text-[#0F0F0F]">
                        {formatNPR(item.priceNPR * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-[#E5E2DC] bg-[#F5F1EB]/60 p-6">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-[#4A4845]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#0F0F0F]">
                  {formatNPR(subtotalNPR)}
                </span>
              </div>
              <div className="flex justify-between text-[#4A4845]">
                <span>Delivery (Kathmandu Valley est.)</span>
                <span className="font-mono tabular-nums text-[#0F0F0F]">
                  {deliveryFeeNPR === 0 ? "Free" : formatNPR(deliveryFeeNPR)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E5E2DC] pt-2.5 text-base font-semibold text-[#0F0F0F]">
                <span>Estimated Total</span>
                <span className="font-mono tabular-nums">
                  {formatNPR(totalNPR)}
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate("/cart");
                }}
                className="border border-[#0F0F0F] bg-white px-4 py-3 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
              >
                View Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate("/checkout");
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#0F0F0F] px-4 py-3 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Checkout
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
