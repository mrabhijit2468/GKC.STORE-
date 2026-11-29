import React, { useState } from "react";
import {
  AlertCircle,
  Banknote,
  Building2,
  Lock,
  QrCode,
  ShieldAlert,
  Wallet,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { ProductMedia } from "../components/ProductMedia";
import {
  calculateDeliveryFee,
  formatNPR,
  STORE_CONFIG,
} from "../config/storeConfig";
import { useCart } from "../context/CartContext";
import { storageService } from "../services/storageService";
import {
  CheckoutFormData,
  DemoOrder,
  DeliveryZone,
  PaymentMethod,
} from "../types/store";

function generateDemoOrderReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `GKC-DEMO-${code}`;
}

export function CheckoutPage() {
  const { items, subtotalNPR, deliveryZone, setDeliveryZone, clearCart } =
    useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: "",
    phone: "",
    email: "",
    city: "Kathmandu",
    address: "",
    deliveryZone,
    orderNotes: "",
    paymentMethod: "cod",
    paymentReference: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>(
    {}
  );

  const activeDeliveryFee = calculateDeliveryFee(subtotalNPR, form.deliveryZone);
  const totalNPR = subtotalNPR + activeDeliveryFee;

  const updateField = <K extends keyof CheckoutFormData>(
    key: K,
    value: CheckoutFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleZoneChange = (zone: DeliveryZone) => {
    updateField("deliveryZone", zone);
    setDeliveryZone(zone);
    if (zone === "outside-valley" && form.paymentMethod === "cod") {
      updateField("paymentMethod", "bank-transfer");
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof CheckoutFormData, string>> = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }

    const cleanedPhone = form.phone.replace(/[\s-]/g, "");
    if (!/^(\+?977)?9[678]\d{8}$/.test(cleanedPhone)) {
      nextErrors.phone =
        "Enter a valid 10-digit Nepal mobile number (e.g. 9848355168).";
    }

    if (
      form.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address or leave blank.";
    }

    if (!form.city.trim()) {
      nextErrors.city = "Please enter your city or municipality.";
    }

    if (!form.address.trim() || form.address.trim().length < 6) {
      nextErrors.address =
        "Please enter your complete street/tole delivery address.";
    }

    if (form.paymentMethod === "esewa") {
      nextErrors.paymentMethod =
        "eSewa online checkout is coming soon. Please choose COD, Bank Transfer, or QR Payment.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validate()) return;

    const orderReference = generateDemoOrderReference();

    const statusMap: Record<PaymentMethod, string> = {
      cod: "Demo Order Created — Cash on Delivery Selected (Not Yet Saved to Server)",
      "bank-transfer":
        "Demo Order Created — Awaiting Official Bank Details & Manual Verification",
      "qr-payment":
        "Demo Order Created — Awaiting Official QR Setup & Manual Verification",
      esewa: "Coming Soon",
    };

    const demoOrder: DemoOrder = {
      orderReference,
      createdAt: new Date().toISOString(),
      isDemoPrototype: true,
      customer: {
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        city: form.city.trim(),
        address: form.address.trim(),
        deliveryZone: form.deliveryZone,
        orderNotes: form.orderNotes.trim() || undefined,
      },
      items: [...items],
      pricing: {
        subtotalNPR,
        deliveryNPR: activeDeliveryFee,
        totalNPR,
      },
      paymentMethod: form.paymentMethod,
      paymentReference: form.paymentReference.trim() || undefined,
      statusLabel: statusMap[form.paymentMethod],
    };

    storageService.saveDemoOrder(demoOrder);
    clearCart();
    navigate(`/order-confirmation/${orderReference}`);
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0F0F0F]">
          Your bag is empty
        </h1>
        <p className="mt-3 text-sm text-[#6B6966]">
          Add items from the GKC STORE catalog before proceeding to guest
          checkout.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#0F0F0F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-[#E5E2DC] pb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
          No Account Required
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-[#0F0F0F]">
          Guest Checkout
        </h1>
      </div>

      {/* Prototype Transparency Notice */}
      <div className="mt-6 flex items-start gap-3 border border-[#E5E2DC] bg-[#F5F1EB] p-4 text-xs text-[#4A4845]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0F0F0F]" />
        <p>
          <strong className="font-semibold text-[#0F0F0F]">
            Frontend Prototype Mode:
          </strong>{" "}
          Submitting this form generates a unique demo order reference stored
          locally in your browser. No order is permanently recorded on a server
          and no online payment is verified until backend and merchant APIs are
          connected.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start"
      >
        {/* Left: Delivery & Payment Details */}
        <div className="space-y-8 lg:col-span-7">
          {/* Customer Details */}
          <section className="border border-[#E5E2DC] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
              1. Customer &amp; Delivery Details
            </h2>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Full Name <span className="text-[#991B1B]">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  placeholder="e.g. Aarav Shrestha"
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#991B1B]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Phone Number (Nepal) <span className="text-[#991B1B]">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 font-mono text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Email Address <span className="text-[#6B6966]">(Optional)</span>
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="deliveryZone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Delivery Area <span className="text-[#991B1B]">*</span>
                </label>
                <select
                  id="deliveryZone"
                  value={form.deliveryZone}
                  onChange={(e) =>
                    handleZoneChange(e.target.value as DeliveryZone)
                  }
                  className="mt-1.5 w-full border border-[#E5E2DC] bg-white px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                >
                  <option value="kathmandu-valley">
                    Inside Kathmandu Valley (COD Available)
                  </option>
                  <option value="outside-valley">
                    Outside Kathmandu Valley (Courier)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  City / Location <span className="text-[#991B1B]">*</span>
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="e.g. New Baneshwar, Kathmandu"
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.city}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Complete Delivery Address{" "}
                  <span className="text-[#991B1B]">*</span>
                </label>
                <input
                  id="address"
                  type="text"
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  placeholder="Tole, Ward No., nearest landmark (e.g. Near Alfa Beta Complex, New Baneshwar)"
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-[#991B1B]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="orderNotes"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#0F0F0F]"
                >
                  Order Notes <span className="text-[#6B6966]">(Optional)</span>
                </label>
                <textarea
                  id="orderNotes"
                  rows={2}
                  value={form.orderNotes}
                  onChange={(e) => updateField("orderNotes", e.target.value)}
                  placeholder="Preferred delivery window, sizing check request, or landmark instructions..."
                  className="mt-1.5 w-full border border-[#E5E2DC] px-3.5 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Options */}
          <section className="border border-[#E5E2DC] bg-white p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
              2. Payment Method
            </h2>
            <p className="mt-1 text-xs text-[#6B6966]">
              Choose your preferred Nepal payment method. Official bank, QR, and
              eSewa merchant credentials will be enabled at launch.
            </p>

            <div className="mt-5 space-y-3">
              {/* Cash on Delivery */}
              <label
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  form.paymentMethod === "cod"
                    ? "border-[#0F0F0F] bg-[#F5F1EB]/70"
                    : "border-[#E5E2DC] hover:border-[#0F0F0F]"
                } ${
                  form.deliveryZone === "outside-valley"
                    ? "opacity-60 cursor-not-allowed"
                    : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  disabled={form.deliveryZone === "outside-valley"}
                  checked={form.paymentMethod === "cod"}
                  onChange={() => updateField("paymentMethod", "cod")}
                  className="mt-1 accent-[#0F0F0F]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F0F0F]">
                      <Banknote className="h-4 w-4" />
                      Cash on Delivery (COD)
                    </span>
                    <span className="font-mono text-xs text-[#4A4845]">
                      Kathmandu Valley
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A4845]">
                    {form.deliveryZone === "kathmandu-valley"
                      ? "Pay in cash upon delivery anywhere inside Kathmandu, Lalitpur, and Bhaktapur."
                      : "COD is currently available inside Kathmandu Valley only. Switch delivery area or select Bank/QR below."}
                  </p>
                </div>
              </label>

              {/* Bank Transfer */}
              <label
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  form.paymentMethod === "bank-transfer"
                    ? "border-[#0F0F0F] bg-[#F5F1EB]/70"
                    : "border-[#E5E2DC] hover:border-[#0F0F0F]"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank-transfer"
                  checked={form.paymentMethod === "bank-transfer"}
                  onChange={() => updateField("paymentMethod", "bank-transfer")}
                  className="mt-1 accent-[#0F0F0F]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F0F0F]">
                      <Building2 className="h-4 w-4" />
                      Bank Transfer
                    </span>
                    <span className="font-mono text-xs text-[#4A4845]">
                      Manual Verification
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A4845]">
                    Direct Nepal bank transfer. Official account details will be
                    confirmed by GKC STORE before processing.
                  </p>
                </div>
              </label>

              {form.paymentMethod === "bank-transfer" && (
                <div className="border border-[#E5E2DC] bg-[#F5F1EB]/60 p-4 text-xs text-[#4A4845] space-y-2">
                  <p className="font-semibold text-[#0F0F0F]">
                    {STORE_CONFIG.bankTransferPlaceholder.notice}
                  </p>
                  <div className="grid gap-1.5 border-t border-[#DCD6CC] pt-2 sm:grid-cols-2 font-mono">
                    <p>Bank: {STORE_CONFIG.bankTransferPlaceholder.bankName}</p>
                    <p>
                      Account Holder:{" "}
                      {STORE_CONFIG.bankTransferPlaceholder.accountHolder}
                    </p>
                    <p>
                      Account No:{" "}
                      {STORE_CONFIG.bankTransferPlaceholder.accountNumber}
                    </p>
                    <p>Branch: {STORE_CONFIG.bankTransferPlaceholder.branch}</p>
                  </div>
                  <p>{STORE_CONFIG.bankTransferPlaceholder.instructions}</p>
                  <div className="pt-2">
                    <label
                      htmlFor="bankRef"
                      className="block font-sans font-medium text-[#0F0F0F]"
                    >
                      Optional Demo Reference Note
                    </label>
                    <input
                      id="bankRef"
                      type="text"
                      value={form.paymentReference}
                      onChange={(e) =>
                        updateField("paymentReference", e.target.value)
                      }
                      placeholder="Optional reference note (for prototype testing)"
                      className="mt-1 w-full border border-[#D4CFC7] bg-white px-3 py-2 text-xs text-[#0F0F0F]"
                    />
                  </div>
                </div>
              )}

              {/* QR Payment */}
              <label
                className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                  form.paymentMethod === "qr-payment"
                    ? "border-[#0F0F0F] bg-[#F5F1EB]/70"
                    : "border-[#E5E2DC] hover:border-[#0F0F0F]"
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="qr-payment"
                  checked={form.paymentMethod === "qr-payment"}
                  onChange={() => updateField("paymentMethod", "qr-payment")}
                  className="mt-1 accent-[#0F0F0F]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F0F0F]">
                      <QrCode className="h-4 w-4" />
                      QR Payment
                    </span>
                    <span className="font-mono text-xs text-[#4A4845]">
                      Official QR Pending
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4A4845]">
                    {STORE_CONFIG.qrPaymentPlaceholder.supportedApps}
                  </p>
                </div>
              </label>

              {form.paymentMethod === "qr-payment" && (
                <div className="border border-[#E5E2DC] bg-[#F5F1EB]/60 p-4 text-xs text-[#4A4845]">
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    <div className="flex h-32 w-32 shrink-0 flex-col items-center justify-center border border-dashed border-[#0F0F0F]/40 bg-white p-3 text-center">
                      <QrCode className="h-8 w-8 text-[#6B6966]" />
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-wide text-[#6B6966]">
                        Official Store QR Placeholder
                      </span>
                    </div>
                    <div className="space-y-2">
                      <p className="font-semibold text-[#0F0F0F]">
                        Amount Due: {formatNPR(totalNPR)}
                      </p>
                      <p>{STORE_CONFIG.qrPaymentPlaceholder.notice}</p>
                      <input
                        type="text"
                        value={form.paymentReference}
                        onChange={(e) =>
                          updateField("paymentReference", e.target.value)
                        }
                        placeholder="Optional transaction remark (prototype)"
                        className="w-full border border-[#D4CFC7] bg-white px-3 py-2 text-xs text-[#0F0F0F]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* eSewa (Coming Soon) */}
              <div className="flex items-start gap-3 border border-[#E5E2DC] bg-[#F8F7F5] p-4 opacity-75">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="esewa"
                  disabled
                  checked={false}
                  onChange={() => {}}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F0F0F]">
                      <Wallet className="h-4 w-4" />
                      eSewa Digital Wallet
                    </span>
                    <span className="border border-[#D4CFC7] bg-white px-2 py-0.5 font-mono text-[11px] text-[#4A4845]">
                      Coming Soon
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#6B6966]">
                    Official eSewa merchant API verification will be activated
                    once merchant credentials and server-side verification are
                    configured.
                  </p>
                </div>
              </div>

              {errors.paymentMethod && (
                <p className="flex items-center gap-1.5 text-xs text-[#991B1B]">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.paymentMethod}
                </p>
              )}
            </div>
          </section>
        </div>

        {/* Right: Order Review & Submit */}
        <aside className="border border-[#E5E2DC] bg-[#F5F1EB]/70 p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
            Order Summary ({items.length}{" "}
            {items.length === 1 ? "line item" : "line items"})
          </h2>

          <ul className="mt-5 divide-y divide-[#DCD6CC] border-y border-[#DCD6CC]">
            {items.map((item) => (
              <li key={item.cartItemId} className="flex gap-3 py-3.5">
                <div className="w-16 shrink-0 border border-[#DCD6CC]">
                  <ProductMedia
                    src={item.imageUrl}
                    alt={item.name}
                    focalClass={item.imageFocalClass}
                    aspectClass="aspect-square"
                  />
                </div>
                <div className="flex-1 min-w-0 text-xs">
                  <p className="font-medium text-[#0F0F0F] truncate">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[#6B6966]">
                    Size {item.selectedSize} · {item.selectedColor} · Qty{" "}
                    {item.quantity}
                  </p>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#0F0F0F]">
                  {formatNPR(item.priceNPR * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2.5 text-sm">
            <div className="flex justify-between text-[#4A4845]">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums text-[#0F0F0F]">
                {formatNPR(subtotalNPR)}
              </span>
            </div>
            <div className="flex justify-between text-[#4A4845]">
              <span>
                Delivery (
                {form.deliveryZone === "kathmandu-valley"
                  ? "Kathmandu Valley"
                  : "Outside Valley"}
                )
              </span>
              <span className="font-mono tabular-nums text-[#0F0F0F]">
                {activeDeliveryFee === 0 ? "Free" : formatNPR(activeDeliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#DCD6CC] pt-3 text-base font-semibold text-[#0F0F0F]">
              <span>Total Payable</span>
              <span className="font-mono tabular-nums">
                {formatNPR(totalNPR)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 bg-[#0F0F0F] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
          >
            <Lock className="h-3.5 w-3.5" />
            Generate Demo Order Reference
          </button>

          <p className="mt-3 text-center text-[11px] leading-relaxed text-[#6B6966]">
            Frontend prototype checkout. Orders are stored only in your browser
            session and are not transmitted to a live backend or payment
            gateway.
          </p>
        </aside>
      </form>
    </div>
  );
}
