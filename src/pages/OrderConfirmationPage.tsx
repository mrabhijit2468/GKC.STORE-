import { CheckCircle2, Info, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { buildWhatsAppLink, formatNPR } from "../config/storeConfig";
import { storageService } from "../services/storageService";

export function OrderConfirmationPage() {
  const { orderReference } = useParams<{ orderReference: string }>();
  const order = orderReference
    ? storageService.getDemoOrderByRef(orderReference)
    : null;

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0F0F0F]">
          Demo Order Reference Not Found
        </h1>
        <p className="mt-3 text-sm text-[#6B6966]">
          Demo order previews are stored in your current browser’s local
          storage. Place a new demo checkout or return to the GKC STORE catalog.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#0F0F0F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const paymentLabel =
    order.paymentMethod === "cod"
      ? "Cash on Delivery (Kathmandu Valley)"
      : order.paymentMethod === "bank-transfer"
      ? "Bank Transfer (Manual Verification Pending)"
      : "QR Payment (Official QR Pending)";

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="border border-[#E5E2DC] bg-white p-6 sm:p-10">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#0F0F0F]" />
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Frontend Prototype Preview
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
              Demo Order Summary Generated
            </h1>
            <p className="mt-2 text-sm text-[#4A4845]">
              Thank you,{" "}
              <strong className="font-semibold text-[#0F0F0F]">
                {order.customer.fullName}
              </strong>
              . Your unique demo order reference is{" "}
              <span className="font-mono font-semibold text-[#0F0F0F]">
                {order.orderReference}
              </span>
              .
            </p>
          </div>
        </div>

        {/* Clear Prototype Notice */}
        <div className="mt-6 flex items-start gap-2.5 border border-[#E5E2DC] bg-[#F5F1EB] p-4 text-xs text-[#4A4845]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F0F0F]" />
          <p>
            <strong className="font-semibold text-[#0F0F0F]">
              Notice:
            </strong>{" "}
            This is a frontend prototype confirmation saved only in local
            storage. No backend database write or payment verification has
            occurred. To complete a real purchase today, send your order summary
            to GKC STORE on WhatsApp.
          </p>
        </div>

        {/* Order Details Grid */}
        <div className="mt-8 grid gap-6 border-y border-[#E5E2DC] py-6 text-sm sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Customer &amp; Delivery
            </p>
            <p className="mt-2 font-medium text-[#0F0F0F]">
              {order.customer.fullName}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[#4A4845]">
              {order.customer.phone}
            </p>
            {order.customer.email && (
              <p className="mt-0.5 text-xs text-[#4A4845]">
                {order.customer.email}
              </p>
            )}
            <p className="mt-2 text-xs text-[#4A4845]">
              {order.customer.address}, {order.customer.city}
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Payment &amp; Status
            </p>
            <p className="mt-2 font-medium text-[#0F0F0F]">{paymentLabel}</p>
            <p className="mt-1 text-xs text-[#4A4845]">{order.statusLabel}</p>
            {order.paymentReference && (
              <p className="mt-1 font-mono text-xs text-[#4A4845]">
                Ref Note: {order.paymentReference}
              </p>
            )}
          </div>
        </div>

        {/* Line Items */}
        <div className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
            Items Ordered
          </h2>
          <ul className="mt-3 divide-y divide-[#E5E2DC]">
            {order.items.map((item) => (
              <li
                key={item.cartItemId}
                className="flex items-center justify-between gap-4 py-3 text-sm"
              >
                <div>
                  <p className="font-medium text-[#0F0F0F]">{item.name}</p>
                  <p className="text-xs text-[#6B6966]">
                    Size {item.selectedSize} · {item.selectedColor} · Qty{" "}
                    {item.quantity}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-[#0F0F0F]">
                  {formatNPR(item.priceNPR * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-[#E5E2DC] pt-4 text-sm">
            <div className="flex justify-between text-[#4A4845]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">
                {formatNPR(order.pricing.subtotalNPR)}
              </span>
            </div>
            <div className="flex justify-between text-[#4A4845]">
              <span>Delivery</span>
              <span className="font-mono tabular-nums">
                {order.pricing.deliveryNPR === 0
                  ? "Free"
                  : formatNPR(order.pricing.deliveryNPR)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E5E2DC] pt-2.5 text-base font-semibold text-[#0F0F0F]">
              <span>Total</span>
              <span className="font-mono tabular-nums">
                {formatNPR(order.pricing.totalNPR)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(
              `Hello GKC STORE, here is my demo order preview (${
                order.orderReference
              }) for ${order.items
                .map((i) => `${i.name} (${i.selectedSize}, x${i.quantity})`)
                .join(", ")} — Total: ${formatNPR(order.pricing.totalNPR)}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F0F0F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Send Order to WhatsApp
          </a>
          <Link
            to="/shop"
            className="border border-[#E5E2DC] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:border-[#0F0F0F] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
