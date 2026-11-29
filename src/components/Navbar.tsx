import React, { useState } from "react";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { label: "Shop All", to: "/shop" },
  { label: "Men's Wear", to: "/shop?category=Men%27s+Wear" },
  { label: "Women's Wear", to: "/shop?category=Women%27s+Wear" },
  { label: "Footwear", to: "/shop?category=Footwear" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const { itemCount, openDrawer } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/shop");
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5E2DC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Mobile menu trigger + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
            <Link to="/" aria-label="GKC STORE Home" className="shrink-0">
              <BrandLogo />
            </Link>
          </div>

          {/* Primary Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A4845]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F0F0F] transition-colors border-b border-transparent hover:border-[#0F0F0F]"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Utility Actions: Search, Account Placeholder, Cart */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="inline-flex h-10 w-10 items-center justify-center text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={() => setAccountModalOpen(true)}
              aria-label="Account status"
              className="inline-flex h-10 w-10 items-center justify-center text-[#0F0F0F] hover:bg-[#F5F1EB] transition-colors"
            >
              <User className="h-[18px] w-[18px]" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Shopping bag with ${itemCount} items`}
              className="inline-flex h-10 items-center gap-2 border border-[#E5E2DC] bg-[#F5F1EB]/70 px-3 text-xs font-medium tracking-wide text-[#0F0F0F] hover:border-[#0F0F0F] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="tabular-nums font-mono text-xs">
                ({itemCount})
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Inline Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E5E2DC] bg-[#F5F1EB]/60 px-4 py-3 sm:px-6 lg:px-8">
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <Search className="h-4 w-4 text-[#6B6966] shrink-0" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coats, shirts, Chelsea boots, accessories..."
                className="w-full bg-white border border-[#E5E2DC] px-3.5 py-2 text-sm text-[#0F0F0F] placeholder:text-[#6B6966] focus:border-[#0F0F0F] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#0F0F0F] px-5 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors whitespace-nowrap shrink-0"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-2 text-[#6B6966] hover:text-[#0F0F0F]"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E5E2DC] bg-white px-4 py-4 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[#E5E2DC]">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-[#0F0F0F] hover:text-[#6B6966]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-sm font-medium text-[#0F0F0F]"
              >
                Shopping Bag ({itemCount})
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Account Placeholder Modal */}
      {accountModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="account-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div className="w-full max-w-md border border-[#E5E2DC] bg-white p-6 sm:p-8 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#6B6966]">
                  Customer Account
                </p>
                <h2
                  id="account-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-[#0F0F0F]"
                >
                  Guest Shopping Ready
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAccountModalOpen(false)}
                aria-label="Close account modal"
                className="p-1.5 text-[#6B6966] hover:text-[#0F0F0F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4845]">
              GKC STORE lets you browse, save items in your shopping bag, and
              complete checkout without creating an account. Customer sign-in
              and saved order history will arrive when backend integration is
              connected.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/shop"
                onClick={() => setAccountModalOpen(false)}
                className="bg-[#0F0F0F] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#2A2A2A] transition-colors"
              >
                Browse Collection
              </Link>
              <button
                type="button"
                onClick={() => setAccountModalOpen(false)}
                className="border border-[#E5E2DC] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#0F0F0F] hover:border-[#0F0F0F] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
