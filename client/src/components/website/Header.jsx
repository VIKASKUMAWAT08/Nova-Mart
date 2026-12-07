"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, UserRound, Heart, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";

export default function Header() {
const { cartCount } = useCart();
const pathname = usePathname();

const [isMenuOpen, setIsMenuOpen] = useState(false);

const menuItems = [
{ name: "Home", path: "/" },
{ name: "All Products", path: "/products" },
{ name: "Categories", path: "/categories" },
{ name: "Today's Deals", path: "/deals" },
];

const linkClass = (path) =>
`transition ${pathname === path ? "text-blue-600" : "text-gray-600"}`;

return (
<header className="sticky top-0 z-50 bg-white shadow-sm relative">

  {/* Main Header */}
  <div className="border-b border-gray-100">
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4">

      {/* Logo */}
      <Link
        href="/"
        className="shrink-0 text-2xl font-extrabold tracking-tight text-blue-600"
      >
        Nova<span className="text-gray-900">Mart</span>
      </Link>

      {/* Search */}
      <form className="hidden max-w-xl flex-1 items-center rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 md:flex">
        <input
          type="text"
          placeholder="Search for products, brands and more..."
          className="w-full bg-transparent text-sm outline-none"
        />

        <button type="button" aria-label="Search">
          <Search size={21} className="text-gray-500" />
        </button>
      </form>

      {/* Header Icons */}
      <div className="flex items-center gap-5">

        {/* Account */}
        <Link
          href="/account"
          aria-label="My Account"
          className={`hidden items-center gap-2 transition sm:flex ${
            pathname === "/account"
              ? "text-blue-600"
              : "text-gray-700"
          }`}
        >
          <UserRound size={22} />
          <span className="text-sm font-medium">Account</span>
        </Link>

        {/* Wishlist */}
        <Link
          href="/wishlist"
          aria-label="Wishlist"
          className={`relative transition ${
            pathname === "/wishlist"
              ? "text-blue-600"
              : "text-gray-600"
          }`}
        >
          <Heart size={23} />
        </Link>

        {/* Cart */}
        <Link
          href="/cart"
          aria-label={`Shopping Cart, ${cartCount} items`}
          className={`relative transition ${
            pathname === "/cart"
              ? "text-blue-600"
              : "text-gray-600"
          }`}
        >
          <ShoppingCart size={24} />

          {cartCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[11px] font-bold text-white">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-700 transition hover:text-blue-600 md:hidden"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>
    </div>
  </div>

  {/* Desktop Navigation */}
  <nav className="hidden md:block">
    <div className="mx-auto flex max-w-7xl items-center gap-8 px-4 py-3 text-sm font-medium">

      {menuItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          className={linkClass(item.path)}
        >
          {item.name}
        </Link>
      ))}

    </div>
  </nav>

  {/* Mobile Navigation */}
  {isMenuOpen && (
    <div className="absolute left-0 top-full w-full border-t border-gray-100 bg-white shadow-lg md:hidden">

      <div className="flex flex-col px-5 py-3">

        {/* Mobile Account */}
        <Link
          href="/account"
          onClick={() => setIsMenuOpen(false)}
          className={`flex items-center gap-3 border-b border-gray-100 py-4 text-sm font-medium ${
            pathname === "/account"
              ? "text-blue-600"
              : "text-gray-700"
          }`}
        >
          <UserRound size={19} />
          Account
        </Link>

        {/* Mobile Menu Links */}
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            onClick={() => setIsMenuOpen(false)}
            className={`border-b border-gray-100 py-4 text-sm font-medium ${linkClass(
              item.path
            )}`}
          >
            {item.name}
          </Link>
        ))}

      </div>
    </div>
  )}

</header>

);
}
