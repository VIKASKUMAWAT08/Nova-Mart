'use client'
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import {
Mail,
MapPin,
Phone,
ArrowRight
} from "lucide-react";


export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {" "}
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-block text-3xl font-extrabold tracking-tight text-blue-500"
            >
              Nova<span className="text-white">Mart</span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Discover quality products across your favorite categories.
              Nova-Mart makes everyday shopping simple, convenient, and
              enjoyable.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-lg bg-gray-800 p-2.5 transition hover:bg-blue-600 hover:text-white"
              >
                <FaFacebookF size={19} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-lg bg-gray-800 p-2.5 transition hover:bg-pink-600 hover:text-white"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="rounded-lg bg-gray-800 p-2.5 transition hover:bg-gray-600 hover:text-white"
              >
                <FaXTwitter size={19} />
              </a>

              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="rounded-lg bg-gray-800 p-2.5 transition hover:bg-red-600 hover:text-white"
              >
                <FaYoutube size={19} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="transition hover:text-blue-400"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/categories"
                  className="transition hover:text-blue-400"
                >
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/deals" className="transition hover:text-blue-400">
                  Today's Deals
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/account"
                  className="transition hover:text-blue-400"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/orders" className="transition hover:text-blue-400">
                  Track Order
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="transition hover:text-blue-400"
                >
                  Shipping Information
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="transition hover:text-blue-400"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition hover:text-blue-400"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-base font-bold text-white">
              Get in Touch
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-blue-400" />
                <span>support@novamart.com</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-blue-400" />
                <span>Customer Support</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-400" />
                <span>Shopping made simple, wherever you are.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-gray-800 bg-gray-900 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h3 className="text-lg font-bold text-white">Stay in the loop</h3>
            <p className="mt-2 text-sm text-gray-400">
              Get updates about new arrivals and special offers.
            </p>
          </div>

          <form
            onSubmit={(event) => event.preventDefault()}
            className="mt-5 flex w-full max-w-md items-center gap-2 rounded-xl bg-white p-1.5 sm:mt-0"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 px-3 py-2 text-sm text-gray-900 outline-none"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Subscribe
              <ArrowRight size={16} />
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-center text-xs text-gray-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Nova-Mart. All rights reserved.</p>

          <div className="flex flex-wrap justify-center gap-5">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
