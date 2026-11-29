import { ArrowRight, MapPin, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { STORE_CONFIG } from "../config/storeConfig";
import { STORE_MEDIA } from "../data/products";

export function AboutPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#6B6966]">
              About GKC STORE
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight text-[#0F0F0F] sm:text-5xl">
              Independent Kathmandu Wardrobe Essentials.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A4845]">
              Rooted in New Baneshwar, Kathmandu, GKC STORE curates clothing,
              footwear, and leather accessories shaped around clean lines,
              tactile fabrics, and quiet confidence.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4845]">
              Instead of loud seasonal gimmicks, our collections focus on
              versatile tailoring—wool coats, heavyweight knits, breathable
              cotton poplin, and durable Chelsea boots—designed to transition
              seamlessly through Kathmandu’s changing seasons.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#0F0F0F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Explore the Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="border border-[#E5E2DC] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:border-[#0F0F0F] transition-colors"
              >
                Visit or Contact Us
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#E5E2DC] bg-[#F5F1EB]">
            <img
              src={STORE_MEDIA.womensAtelier}
              alt="GKC STORE tailoring studio aesthetic"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Brand Pillars */}
      <section className="border-t border-[#E5E2DC] bg-[#F5F1EB] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border border-[#DCD6CC] bg-white p-7">
              <MapPin className="h-5 w-5 text-[#0F0F0F]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#0F0F0F]">
                New Baneshwar Studio
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4845]">
                Operating out of {STORE_CONFIG.location.fullAddress}, serving
                youthful, design-conscious shoppers across Nepal.
              </p>
            </div>

            <div className="border border-[#DCD6CC] bg-white p-7">
              <Truck className="h-5 w-5 text-[#0F0F0F]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#0F0F0F]">
                Valley Cash on Delivery
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4845]">
                Fast doorstep Cash on Delivery inside Kathmandu Valley with
                complimentary shipping on orders above Rs. 5,000.
              </p>
            </div>

            <div className="border border-[#DCD6CC] bg-white p-7">
              <ShieldCheck className="h-5 w-5 text-[#0F0F0F]" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#0F0F0F]">
                Transparent Pricing
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4845]">
                Honest NPR pricing, clear size and material notes, and direct
                WhatsApp sizing support on {STORE_CONFIG.contact.phoneInternational}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
