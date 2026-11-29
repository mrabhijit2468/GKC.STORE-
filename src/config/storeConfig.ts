import { DeliveryZone } from "../types/store";

export const STORE_CONFIG = {
  brandName: "GKC STORE",
  tagline: "Contemporary Fashion, Footwear & Accessories",
  location: {
    street: "New Baneshwar",
    city: "Kathmandu",
    country: "Nepal",
    fullAddress: "New Baneshwar, Kathmandu, Nepal",
    hours: "Sun – Fri: 10:00 AM – 7:30 PM | Sat: 11:00 AM – 6:00 PM",
  },
  contact: {
    phoneDisplay: "9848355168",
    phoneInternational: "+977 9848355168",
    telHref: "tel:+9779848355168",
    whatsappNumber: "9779848355168",
    whatsappUrl: "https://wa.me/9779848355168",
    emailPlaceholder: "hello@gkcstore.com.np",
    instagramHandle: "@gkcstore.np",
    instagramUrl: "https://instagram.com",
    facebookUrl: "https://facebook.com",
  },
  currency: {
    code: "NPR",
    symbol: "Rs.",
  },
  delivery: {
    freeKathmanduThresholdNPR: 5000,
    kathmanduValleyFeeNPR: 150,
    outsideValleyFeeNPR: 250,
    kathmanduCities: [
      "Kathmandu",
      "Lalitpur",
      "Bhaktapur",
      "New Baneshwar",
      "Kirtipur",
      "Madhyapur Thimi",
    ],
  },
  bankTransferPlaceholder: {
    notice:
      "Placeholder bank details shown for frontend prototype preview. Replace with official GKC STORE bank credentials prior to launch.",
    bankName: "[Official Bank Name — Pending Setup]",
    accountHolder: "GKC STORE",
    accountNumber: "[Account Number — Pending Setup]",
    branch: "New Baneshwar Branch, Kathmandu",
    instructions:
      "Once official bank details are active, include your Order Reference in the transfer remarks. Orders remain awaiting manual verification until confirmed.",
  },
  qrPaymentPlaceholder: {
    notice:
      "Official store QR image will be uploaded by the store owner. No fake payment QR is generated.",
    supportedApps: "Fonepay · Mobile Banking · ConnectIPS (when active)",
  },
} as const;

export function formatNPR(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-NP")}`;
}

export function getDiscountPercent(
  priceNPR: number,
  originalPriceNPR?: number
): number | null {
  if (!originalPriceNPR || originalPriceNPR <= priceNPR) return null;
  return Math.round(((originalPriceNPR - priceNPR) / originalPriceNPR) * 100);
}

export function calculateDeliveryFee(
  subtotalNPR: number,
  zone: DeliveryZone
): number {
  if (subtotalNPR <= 0) return 0;
  if (zone === "kathmandu-valley") {
    return subtotalNPR >= STORE_CONFIG.delivery.freeKathmanduThresholdNPR
      ? 0
      : STORE_CONFIG.delivery.kathmanduValleyFeeNPR;
  }
  return STORE_CONFIG.delivery.outsideValleyFeeNPR;
}

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${STORE_CONFIG.contact.whatsappUrl}?text=${encoded}`;
}
