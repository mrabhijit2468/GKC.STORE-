import { useEffect, useMemo, useState } from "react";
import { Info, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { QuickViewModal } from "../components/QuickViewModal";
import { formatNPR } from "../config/storeConfig";
import { SAMPLE_PRODUCTS } from "../data/products";
import { FilterCategory, Product } from "../types/store";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Men's Wear",
  "Women's Wear",
  "Footwear",
  "Accessories",
  "New Arrivals",
  "Sale",
];

type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "discount";

const PRICE_RANGES = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under Rs. 4,000", min: 0, max: 3999 },
  { label: "Rs. 4,000 – Rs. 8,000", min: 4000, max: 8000 },
  { label: "Above Rs. 8,000", min: 8001, max: Infinity },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategoryParam = searchParams.get("category") ?? "All";
  const initialQueryParam = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>(
    CATEGORIES.includes(initialCategoryParam as FilterCategory)
      ? (initialCategoryParam as FilterCategory)
      : "All"
  );
  const [searchQuery, setSearchQuery] = useState(initialQueryParam);
  const [priceRangeIdx, setPriceRangeIdx] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  useEffect(() => {
    const cat = searchParams.get("category") ?? "All";
    const q = searchParams.get("q") ?? "";
    if (CATEGORIES.includes(cat as FilterCategory)) {
      setSelectedCategory(cat as FilterCategory);
    } else {
      setSelectedCategory("All");
    }
    setSearchQuery(q);
  }, [searchParams]);

  const handleCategoryChange = (cat: FilterCategory) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === "All") {
      next.delete("category");
    } else {
      next.set("category", cat);
    }
    setSearchParams(next);
  };

  const handleClearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setPriceRangeIdx(0);
    setSortBy("featured");
    setInStockOnly(false);
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES[priceRangeIdx] ?? PRICE_RANGES[0];
    const query = searchQuery.trim().toLowerCase();

    const list = SAMPLE_PRODUCTS.filter((p) => {
      if (selectedCategory === "New Arrivals" && !p.isNewArrival) return false;
      if (selectedCategory === "Sale" && !p.isSale) return false;
      if (
        selectedCategory !== "All" &&
        selectedCategory !== "New Arrivals" &&
        selectedCategory !== "Sale" &&
        p.category !== selectedCategory
      ) {
        return false;
      }

      if (p.priceNPR < range.min || p.priceNPR > range.max) return false;
      if (inStockOnly && p.stock <= 0) return false;

      if (query) {
        const haystack = `${p.name} ${p.category} ${p.description} ${p.colors
          .map((c) => c.name)
          .join(" ")}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.priceNPR - b.priceNPR);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.priceNPR - a.priceNPR);
    } else if (sortBy === "newest") {
      sorted.sort(
        (a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival))
      );
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => {
        const discA = a.originalPriceNPR ? a.originalPriceNPR - a.priceNPR : 0;
        const discB = b.originalPriceNPR ? b.originalPriceNPR - b.priceNPR : 0;
        return discB - discA;
      });
    }
    return sorted;
  }, [selectedCategory, searchQuery, priceRangeIdx, sortBy, inStockOnly]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-[#E5E2DC] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#6B6966]">
          GKC STORE Catalog
        </p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-serif text-4xl font-semibold text-[#0F0F0F] sm:text-5xl">
              {selectedCategory === "All" ? "Shop All" : selectedCategory}
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#4A4845]">
              Contemporary apparel, handcrafted footwear, and leather
              accessories priced in NPR.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#6B6966]">
            Showing {filteredProducts.length} of {SAMPLE_PRODUCTS.length} items
          </p>
        </div>

        {/* Clear Sample Inventory Banner */}
        <div className="mt-5 flex items-start gap-2.5 border border-[#E5E2DC] bg-[#F5F1EB] px-4 py-3 text-xs text-[#4A4845]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F0F0F]" />
          <p>
            <strong className="font-semibold text-[#0F0F0F]">
              Sample Prototype Catalog:
            </strong>{" "}
            All 14 items below are structured sample products ready to be
            replaced with live GKC STORE inventory once connected to a backend
            database.
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="mt-6 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleCategoryChange(category)}
              className={`border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? "border-[#0F0F0F] bg-[#0F0F0F] text-white"
                  : "border-[#E5E2DC] bg-white text-[#4A4845] hover:border-[#0F0F0F] hover:text-[#0F0F0F]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Search, Price Filter & Sorting Bar */}
      <div className="mt-6 grid gap-3 border-y border-[#E5E2DC] py-4 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6966]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by product name, material, colour..."
            aria-label="Search products"
            className="w-full border border-[#E5E2DC] bg-white py-2.5 pl-9 pr-8 text-sm text-[#0F0F0F] placeholder:text-[#6B6966] focus:border-[#0F0F0F] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B6966] hover:text-[#0F0F0F]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 md:col-span-3">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#6B6966]" />
          <select
            aria-label="Filter by price"
            value={priceRangeIdx}
            onChange={(e) => setPriceRangeIdx(Number(e.target.value))}
            className="w-full border border-[#E5E2DC] bg-white px-3 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
          >
            {PRICE_RANGES.map((r, idx) => (
              <option key={r.label} value={idx}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="w-full border border-[#E5E2DC] bg-white px-3 py-2.5 text-sm text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="newest">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-xs font-medium text-[#0F0F0F] md:col-span-2 md:justify-end">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="h-4 w-4 accent-[#0F0F0F]"
          />
          <span>In Stock Only</span>
        </label>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 border border-[#E5E2DC] bg-[#F5F1EB]/50 p-12 text-center">
          <h2 className="font-serif text-2xl font-semibold text-[#0F0F0F]">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-[#6B6966]">
            Try clearing your search or selecting a broader price range (range{" "}
            {formatNPR(0)}+).
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 bg-[#0F0F0F] px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      )}

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
