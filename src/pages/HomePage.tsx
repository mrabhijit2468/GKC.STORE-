import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Instagram } from "lucide-react";
import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { ProductMedia } from "../components/ProductMedia";
import { QuickViewModal } from "../components/QuickViewModal";
import { STORE_CONFIG } from "../config/storeConfig";
import { SAMPLE_PRODUCTS, STORE_MEDIA } from "../data/products";
import { TESTIMONIALS } from "../data/testimonials";
import { storageService } from "../services/storageService";
import { Product } from "../types/store";

const FEATURED_CATEGORIES = [
  {
    name: "Men's Wear",
    subtitle: "Tailored overshirts, knitwear & wool coats",
    image: STORE_MEDIA.mensTailoring,
    to: "/shop?category=Men%27s+Wear",
  },
  {
    name: "Women's Wear",
    subtitle: "Architectural trenches, poplin & wide trousers",
    image: STORE_MEDIA.womensAtelier,
    to: "/shop?category=Women%27s+Wear",
  },
  {
    name: "Footwear",
    subtitle: "Full-grain Chelsea boots & court sneakers",
    image: STORE_MEDIA.footwearStudio,
    to: "/shop?category=Footwear",
  },
  {
    name: "Accessories",
    subtitle: "Pebble leather bags, cashmere & eyewear",
    image: STORE_MEDIA.accessoriesStudio,
    to: "/shop?category=Accessories",
  },
];

const INSTAGRAM_POSTS = [
  {
    image: STORE_MEDIA.heroCampaign,
    caption: "Autumn tailoring on Baneshwar stone.",
    focal: "object-center",
  },
  {
    image: STORE_MEDIA.mensTailoring,
    caption: "Charcoal Merino layered for morning chill.",
    focal: "object-[50%_20%]",
  },
  {
    image: STORE_MEDIA.footwearStudio,
    caption: "Hand-finished Chelsea boots & cream leather.",
    focal: "object-center",
  },
  {
    image: STORE_MEDIA.accessoriesStudio,
    caption: "Daily carry: pebble leather & tortoiseshell.",
    focal: "object-center",
  },
];

export function HomePage() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const newArrivals = SAMPLE_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = SAMPLE_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }
    const { alreadySubscribed } = storageService.saveNewsletterEmail(trimmed);
    setNewsletterStatus({
      type: "success",
      message: alreadySubscribed
        ? "This email is already saved in your browser prototype list."
        : "Subscribed for preview updates (saved locally in this frontend prototype).",
    });
    setNewsletterEmail("");
  };

  return (
    <div>
      {/* 3. Full-width Editorial Hero Banner */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#141414]">
        <img
          src={STORE_MEDIA.heroCampaign}
          alt="GKC STORE Autumn/Winter editorial collection in Kathmandu"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20"
        />

        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#EAE3D9]">
              New Baneshwar, Kathmandu · Autumn / Winter Edit
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              Tailored Forms for Modern Kathmandu.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
              Elevated everyday clothing, full-grain footwear, and quiet
              accessories crafted in obsidian, ivory, and warm beige tones.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:bg-[#EAE3D9] transition-colors"
              >
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/shop?category=New+Arrivals"
                className="inline-flex items-center gap-2 border border-white/60 px-6 py-3.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-white/10 transition-colors"
              >
                New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Shopping Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Curated Wardrobe
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:underline underline-offset-4"
          >
            View All Products
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="group block border border-[#E5E2DC] bg-white hover:border-[#0F0F0F] transition-colors"
            >
              <ProductMedia
                src={cat.image}
                alt={cat.name}
                focalClass="group-hover:scale-[1.03]"
                aspectClass="aspect-[4/3]"
              />
              <div className="p-4">
                <h3 className="font-serif text-xl font-semibold text-[#0F0F0F]">
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs text-[#6B6966]">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. New Arrivals Collection */}
      <section className="bg-[#F5F1EB] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCD6CC] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
                Latest Drop · Sample Preview
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/shop?category=New+Arrivals"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:underline underline-offset-4"
            >
              Shop New Arrivals
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Promotional Campaign Banner */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-stretch border border-[#E5E2DC] bg-[#0F0F0F] text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EAE3D9]">
              Seasonal Archive Offer
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Selected Outerwear &amp; Footwear Up to 22% Off
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              Designed for crisp mornings and late evenings across Kathmandu
              Valley. Enjoy direct Cash on Delivery in Kathmandu, Lalitpur, and
              Bhaktapur.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop?category=Sale"
                className="inline-flex items-center gap-2 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0F0F0F] hover:bg-[#EAE3D9] transition-colors"
              >
                Explore Sale Edit
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center border border-white/40 px-6 py-3 text-xs font-medium uppercase tracking-wider text-white hover:border-white transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="min-h-[320px] lg:min-h-[440px]">
            <img
              src={STORE_MEDIA.streetwearKnit}
              alt="GKC STORE knitwear and raw denim campaign"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Best Sellers Collection */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E2DC] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Most Requested
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
              Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:underline underline-offset-4"
          >
            Browse Full Catalog
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* 8. Clothing & Footwear Dual Collections */}
      <section className="border-y border-[#E5E2DC] bg-[#F5F1EB]/55 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Link
              to="/shop?category=Women%27s+Wear"
              className="group relative overflow-hidden border border-[#E5E2DC] bg-white"
            >
              <ProductMedia
                src={STORE_MEDIA.womensAtelier}
                alt="GKC STORE Clothing Collection"
                focalClass="group-hover:scale-[1.03]"
                aspectClass="aspect-[4/3]"
              />
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
                  Apparel Collection
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0F0F0F]">
                  Architectural Clothing &amp; Outerwear
                </h3>
                <p className="mt-2 text-sm text-[#4A4845]">
                  Structured wool coats, gabardine trenches, and breathable
                  organic cotton shirts cut for clean daily silhouettes.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] group-hover:underline underline-offset-4">
                  Shop Clothing
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>

            <Link
              to="/shop?category=Footwear"
              className="group relative overflow-hidden border border-[#E5E2DC] bg-white"
            >
              <ProductMedia
                src={STORE_MEDIA.footwearStudio}
                alt="GKC STORE Footwear Collection"
                focalClass="group-hover:scale-[1.03]"
                aspectClass="aspect-[4/3]"
              />
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
                  Footwear Studio
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0F0F0F]">
                  Full-Grain Boots &amp; Court Sneakers
                </h3>
                <p className="mt-2 text-sm text-[#4A4845]">
                  Minimalist Chelsea silhouettes and stitched cupsole sneakers
                  built to navigate Kathmandu streets comfortably.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] group-hover:underline underline-offset-4">
                  Shop Footwear
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="border-b border-[#E5E2DC] pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
            Kathmandu Valley Community
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
            Worn Across the Valley
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#E5E2DC] bg-white p-6 sm:p-7"
            >
              <p className="text-sm leading-relaxed text-[#2F2E2C]">
                “{item.quote}”
              </p>
              <footer className="mt-6 border-t border-[#E5E2DC] pt-4">
                <p className="text-sm font-semibold text-[#0F0F0F]">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6B6966]">
                  {item.role} · {item.location}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#6B6966]">
                  Item: {item.purchasedItem}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 10. Newsletter Subscription + 11. Instagram Social Section */}
      <section className="border-t border-[#E5E2DC] bg-[#F5F1EB]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          {/* Newsletter */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
              Private Dispatch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0F0F0F] sm:text-4xl">
              Early Access to Seasonal Releases
            </h2>
            <p className="mt-3 text-sm text-[#4A4845]">
              Receive quiet notes from our New Baneshwar studio when limited
              coats, footwear sizes, and archive drops arrive.
            </p>

            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-6 flex flex-col gap-2 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 border border-[#D4CFC7] bg-white px-4 py-3 text-sm text-[#0F0F0F] placeholder:text-[#6B6966] focus:border-[#0F0F0F] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#0F0F0F] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>

            {newsletterStatus && (
              <p
                role="status"
                className={`mt-3 inline-flex items-center gap-1.5 text-xs ${
                  newsletterStatus.type === "error"
                    ? "text-[#991B1B]"
                    : "text-[#0F0F0F]"
                }`}
              >
                {newsletterStatus.type === "success" && (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {newsletterStatus.message}
              </p>
            )}
          </div>

          {/* Instagram Social Grid */}
          <div className="mt-16 border-t border-[#DCD6CC] pt-14">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
                  Lookbook Journal
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0F0F0F] sm:text-3xl">
                  On Instagram {STORE_CONFIG.contact.instagramHandle}
                </h2>
              </div>
              <a
                href={STORE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:underline underline-offset-4"
              >
                <Instagram className="h-4 w-4" />
                Follow {STORE_CONFIG.contact.instagramHandle}
              </a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {INSTAGRAM_POSTS.map((post, idx) => (
                <Link
                  key={idx}
                  to="/shop"
                  className="group relative overflow-hidden border border-[#DCD6CC] bg-white"
                >
                  <ProductMedia
                    src={post.image}
                    alt={post.caption}
                    focalClass={`${post.focal} group-hover:scale-[1.04]`}
                    aspectClass="aspect-square"
                  />
                  <div className="p-3">
                    <p className="text-xs text-[#4A4845] line-clamp-1">
                      {post.caption}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
