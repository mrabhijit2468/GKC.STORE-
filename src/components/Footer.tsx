import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { buildWhatsAppLink, STORE_CONFIG } from "../config/storeConfig";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E2DC] bg-[#0F0F0F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-white/75">
              Contemporary clothing, footwear, and everyday essentials designed
              for Nepal’s modern wardrobe. Based in New Baneshwar, Kathmandu.
            </p>
            <p className="text-xs text-white/55">
              Cash on Delivery inside Kathmandu Valley · Currency: NPR (Rs.)
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/55">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Men%27s+Wear"
                  className="hover:text-white transition-colors"
                >
                  Men's Wear
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Women%27s+Wear"
                  className="hover:text-white transition-colors"
                >
                  Women's Wear
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Footwear"
                  className="hover:text-white transition-colors"
                >
                  Footwear
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Accessories"
                  className="hover:text-white transition-colors"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=Sale"
                  className="hover:text-white transition-colors"
                >
                  Seasonal Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/55">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About GKC STORE
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-white transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link
                  to="/checkout"
                  className="hover:text-white transition-colors"
                >
                  Guest Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Location & Direct Contact */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-white/55">
              Kathmandu Studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/60" />
                <span>{STORE_CONFIG.location.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-white/60" />
                <a
                  href={STORE_CONFIG.contact.telHref}
                  className="font-mono hover:text-white transition-colors"
                >
                  {STORE_CONFIG.contact.phoneInternational}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-white/60" />
                <a
                  href={buildWhatsAppLink(
                    "Hello GKC STORE, I have a question about your collection."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline underline-offset-4 transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {STORE_CONFIG.brandName}. New Baneshwar, Kathmandu,
            Nepal.
          </p>
          <p>
            Frontend Storefront Prototype · Sample catalog & demo checkout ready
            for backend integration.
          </p>
        </div>
      </div>
    </footer>
  );
}
