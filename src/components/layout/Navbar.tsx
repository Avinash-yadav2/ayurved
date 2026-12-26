"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  User,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Truck,
  Stethoscope,
} from "lucide-react";
import { MAIN_NAV_ITEMS } from "@/config/navigation";

interface NavbarProps {
  cartCount?: number;
}

export default function Navbar({ cartCount = 0 }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    router.push(`/product?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const toggleMobileAccordion = (label: string) => {
    setOpenMobileMenu((prev) => (prev === label ? null : label));
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-300 ${
        scrolled
          ? "shadow-md border-b border-stone-200/90"
          : "border-b border-stone-200/70"
      }`}
    >
      {/* Accessibility: Skip to main content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded bg-ayurved-maroon px-4 py-2 text-sm font-medium text-white"
      >
        Skip to main content
      </a>

      {/* Top Heritage Trust Bar (E-E-A-T + Conversion Links) */}
      <div className="bg-ayurved-maroon text-ayurved-ivory text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="flex items-center gap-1.5 tracking-wide truncate">
            <ShieldCheck
              className="h-3.5 w-3.5 text-ayurved-gold shrink-0"
              aria-hidden="true"
            />
            <span>100% Authentic Ayurvedic Formulations • AYUSH & GMP Certified</span>
          </p>

          <div className="hidden items-center gap-4 md:flex shrink-0">
            <Link
              href="/track-order"
              className="inline-flex items-center gap-1 text-stone-200 hover:text-white transition-colors"
            >
              <Truck className="h-3.5 w-3.5 text-ayurved-gold" aria-hidden="true" />
              <span>Track Order</span>
            </Link>
            <span className="text-stone-400/70">|</span>
            <Link
              href="/consult"
              className="inline-flex items-center gap-1 font-medium text-ayurved-gold hover:underline underline-offset-4"
            >
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Free Vaidya Consultation</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-20 sm:h-22 lg:h-24 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Button + Prominent Logo */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-ayurved-ink hover:bg-stone-100 xl:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-6 w-6" />
          </button>

          <Link
            href="/"
            className="flex items-center py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ayurved-maroon rounded-md"
            aria-label="Ayurved Home"
          >
            <Image
              src="/logo.png"
              alt="Ayurved Official Logo"
              width={240}
              height={80}
              priority
              quality={100}
              className="h-14 w-auto max-w-[190px] sm:h-16 sm:max-w-[220px] lg:h-[72px] lg:max-w-[250px] object-contain"
            />
          </Link>
        </div>

        {/* Center: Desktop Semantic Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden xl:flex xl:items-center"
        >
          <ul className="flex items-center gap-6 2xl:gap-7">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              if (item.children) {
                return (
                  <li key={item.label} className="group relative py-3">
                    <Link
                      href={item.href}
                      className={`inline-flex items-center gap-1 text-[14px] font-medium tracking-wide whitespace-nowrap transition-colors ${
                        isActive
                          ? "text-ayurved-maroon"
                          : "text-ayurved-ink hover:text-ayurved-maroon"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>

                    {/* 2-Column Premium Mega Dropdown */}
                    <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                      <div className="w-[540px] rounded-2xl border border-stone-200 bg-white p-4 shadow-xl">
                        <div className="mb-2.5 flex items-center justify-between border-b border-stone-100 pb-2 px-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-ayurved-gold">
                            Explore {item.label}
                          </span>
                          <Link
                            href={item.href}
                            className="text-xs font-medium text-ayurved-maroon hover:underline"
                          >
                            View All →
                          </Link>
                        </div>

                        <ul className="grid grid-cols-2 gap-1.5">
                          {item.children.map((sub) => (
                            <li key={sub.label}>
                              <Link
                                href={sub.href}
                                className="block rounded-xl px-3 py-2.5 transition-colors hover:bg-ayurved-ivory"
                              >
                                <span className="block text-sm font-medium text-ayurved-ink group-hover/item:text-ayurved-maroon">
                                  {sub.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-ayurved-muted leading-snug">
                                  {sub.description}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`relative py-1 text-[14px] font-medium tracking-wide whitespace-nowrap transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:bg-ayurved-maroon after:transition-all after:duration-200 ${
                      isActive
                        ? "text-ayurved-maroon after:w-full"
                        : "text-ayurved-ink hover:text-ayurved-maroon after:w-0 hover:after:w-full"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Utility Icons (Search, Profile, Cart) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="rounded-full p-2.5 text-ayurved-ink transition-colors hover:bg-ayurved-ivory hover:text-ayurved-maroon"
            aria-label="Search ayurvedic products"
            aria-expanded={searchOpen}
          >
            {searchOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </button>

          <Link
            href="/account"
            className="rounded-full p-2.5 text-ayurved-ink transition-colors hover:bg-ayurved-ivory hover:text-ayurved-maroon"
            aria-label="My Account"
          >
            <User className="h-5 w-5" />
          </Link>

          <Link
            href="/cart"
            className="relative rounded-full p-2.5 text-ayurved-ink transition-colors hover:bg-ayurved-ivory hover:text-ayurved-maroon"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-ayurved-maroon px-1 text-[10px] font-semibold text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-stone-200/80 bg-ayurved-ivory px-4 py-3.5 sm:px-6">
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="mx-auto flex max-w-2xl items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 shadow-xs focus-within:border-ayurved-maroon"
          >
            <Search
              className="h-4 w-4 text-ayurved-muted shrink-0"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Chyawanprash, Ashwagandha, Triphala, Joint Pain..."
              className="w-full bg-transparent text-sm text-ayurved-ink placeholder:text-stone-400 focus:outline-none"
              aria-label="Search products and health concerns"
            />
            <button
              type="submit"
              className="rounded-full bg-ayurved-maroon px-5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-ayurved-maroon-dark shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          <div className="fixed inset-y-0 left-0 flex w-80 max-w-[88vw] flex-col bg-white shadow-2xl">
            {/* Drawer Header with Crisp Logo */}
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <Image
                src="/logo.png"
                alt="Ayurved Official Logo"
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-ayurved-ink hover:bg-stone-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Drawer Links */}
            <nav className="flex-1 overflow-y-auto px-5 py-3">
              <ul className="divide-y divide-stone-100">
                {MAIN_NAV_ITEMS.map((item) => {
                  if (item.children) {
                    const isOpen = openMobileMenu === item.label;
                    return (
                      <li key={item.label} className="py-1">
                        <button
                          type="button"
                          onClick={() => toggleMobileAccordion(item.label)}
                          className="flex w-full items-center justify-between py-3 text-sm font-semibold text-ayurved-ink"
                          aria-expanded={isOpen}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-ayurved-muted transition-transform duration-200 ${
                              isOpen ? "rotate-180 text-ayurved-maroon" : ""
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <ul className="mb-2 ml-2 space-y-1 border-l-2 border-ayurved-gold/40 pl-3">
                            {item.children.map((sub) => (
                              <li key={sub.label}>
                                <Link
                                  href={sub.href}
                                  className="block rounded-md py-2 text-sm text-ayurved-muted hover:text-ayurved-maroon"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="block py-3.5 text-sm font-semibold text-ayurved-ink hover:text-ayurved-maroon"
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer CTAs */}
            <div className="space-y-2.5 border-t border-stone-200 bg-ayurved-ivory p-5">
              <Link
                href="/consult"
                className="block w-full rounded-lg bg-ayurved-maroon py-2.5 text-center text-sm font-medium text-white hover:bg-ayurved-maroon-dark transition-colors"
              >
                Book Free Vaidya Consultation
              </Link>
              <Link
                href="/track-order"
                className="block w-full rounded-lg border border-stone-300 bg-white py-2 text-center text-xs font-medium text-ayurved-ink hover:border-ayurved-maroon transition-colors"
              >
                Track Your Order
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}