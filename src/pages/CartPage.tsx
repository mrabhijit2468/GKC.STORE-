import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductMedia } from "../components/ProductMedia";
import { formatNPR, STORE_CONFIG } from "../config/storeConfig";
import { useCart } from "../context/CartContext";

export function CartPage() {
  const {
    items,
    itemCount,
    subtotalNPR,
    deliveryZone,
    setDeliveryZone,
    deliveryFeeNPR,
    totalNPR,
    freeDeliveryRemainingNPR,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
            Bag Overview
          </p>
          <h1 className="mt-1 font-serif text-4xl font-semibold text-[#0F0F0F]">
            Shopping Cart ({itemCount})
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-medium uppercase tracking-wider text-[#6B6966] hover:text-[#0F0F0F] underline underline-offset-4"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="my-16 border border-[#E5E2DC] bg-[#F5F1EB]/50 p-12 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#6B6966]" />
          <h2 className="mt-4 font-serif text-2xl font-semibold text-[#0F0F0F]">
            Your shopping bag is currently empty
          </h2>
          <p className="mt-2 text-sm text-[#6B6966]">
            Items you add to your bag are automatically saved in your browser.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-block bg-[#0F0F0F] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Items List */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#E5E2DC] border-y border-[#E5E2DC]">
              {items.map((item) => (
                <li
                  key={item.cartItemId}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    to={`/product/${item.slug}`}
                    className="w-28 shrink-0 border border-[#E5E2DC]"
                  >
                    <ProductMedia
                      src={item.imageUrl}
                      alt={item.name}
                      focalClass={item.imageFocalClass}
                      aspectClass="aspect-[4/3]"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#6B6966]">{item.category}</p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="mt-0.5 block font-serif text-xl font-semibold text-[#0F0F0F] hover:underline"
                    >
                      {item.name}
                    </Link>
                    <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[#4A4845]">
                      <span>Size: {item.selectedSize}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="h-3 w-3 border border-black/20"
                          style={{ backgroundColor: item.selectedColorHex }}
                          aria-hidden="true"
                        />
                        {item.selectedColor}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        Unit: {formatNPR(item.priceNPR)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <div className="inline-flex items-center border border-[#E5E2DC]">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F1EB]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-10 text-center font-mono text-xs tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.cartItemId, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.maxStock}
                        aria-label="Increase quantity"
                        className="flex h-9 w-9 items-center justify-center hover:bg-[#F5F1EB] disabled:opacity-40"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[96px]">
                      <p className="font-mono text-sm font-semibold tabular-nums text-[#0F0F0F]">
                        {formatNPR(item.priceNPR * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartItemId)}
                        className="mt-1 inline-flex items-center gap-1 text-xs text-[#6B6966] hover:text-[#991B1B]"
                      >
                        <Trash2 className="h-3 w-3" />
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <aside className="border border-[#E5E2DC] bg-[#F5F1EB]/70 p-6 sm:p-8 lg:col-span-4">
            <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
              Order Summary
            </h2>

            <div className="mt-5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]">
                Delivery Region
              </label>
              <div className="mt-2 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryZone("kathmandu-valley")}
                  className={`flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    deliveryZone === "kathmandu-valley"
                      ? "border-[#0F0F0F] bg-white font-semibold text-[#0F0F0F]"
                      : "border-[#D8D3CA] bg-white/60 text-[#4A4845]"
                  }`}
                >
                  <span>Inside Kathmandu Valley (COD eligible)</span>
                  <span className="font-mono tabular-nums">
                    {subtotalNPR >=
                    STORE_CONFIG.delivery.freeKathmanduThresholdNPR
                      ? "Free"
                      : formatNPR(STORE_CONFIG.delivery.kathmanduValleyFeeNPR)}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryZone("outside-valley")}
                  className={`flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-colors ${
                    deliveryZone === "outside-valley"
                      ? "border-[#0F0F0F] bg-white font-semibold text-[#0F0F0F]"
                      : "border-[#D8D3CA] bg-white/60 text-[#4A4845]"
                  }`}
                >
                  <span>Outside Kathmandu Valley</span>
                  <span className="font-mono tabular-nums">
                    {formatNPR(STORE_CONFIG.delivery.outsideValleyFeeNPR)}
                  </span>
                </button>
              </div>
              {deliveryZone === "kathmandu-valley" &&
                freeDeliveryRemainingNPR > 0 && (
                  <p className="mt-2 text-xs text-[#4A4845]">
                    Add {formatNPR(freeDeliveryRemainingNPR)} more for free
                    Valley delivery.
                  </p>
                )}
            </div>

            <div className="mt-6 space-y-3 border-t border-[#DCD6CC] pt-4 text-sm">
              <div className="flex justify-between text-[#4A4845]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#0F0F0F]">
                  {formatNPR(subtotalNPR)}
                </span>
              </div>
              <div className="flex justify-between text-[#4A4845]">
                <span>Delivery Charges</span>
                <span className="font-mono tabular-nums text-[#0F0F0F]">
                  {deliveryFeeNPR === 0 ? "Free" : formatNPR(deliveryFeeNPR)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#DCD6CC] pt-3 text-base font-semibold text-[#0F0F0F]">
                <span>Total Payable</span>
                <span className="font-mono tabular-nums">
                  {formatNPR(totalNPR)}
                </span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center gap-2 bg-[#0F0F0F] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
            >
              Proceed to Guest Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/shop"
              className="mt-3 block text-center text-xs font-medium text-[#4A4845] hover:text-[#0F0F0F]"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
