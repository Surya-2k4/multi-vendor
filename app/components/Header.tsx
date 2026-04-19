"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-700 shadow-lg">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white">
            <span className="text-2xl">🌾</span>
            <div className="hidden sm:flex flex-col">
              <span className="text-lg font-bold leading-none">Tribal Harvest</span>
              <span className="text-xs leading-none text-green-100">Sustainable Agriculture</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-green-50 transition hover:text-white">
              Marketplace
            </Link>
            <Link href="/dashboard" className="text-sm font-medium text-green-50 transition hover:text-white">
              Dashboard
            </Link>
            <Link href="/about" className="text-sm font-medium text-green-50 transition hover:text-white">
              About
            </Link>
            <div className="flex gap-3">
              <Link
                href="/login"
                className="rounded-full border border-white px-4 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-emerald-700"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-green-50"
              >
                Join
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-green-400 pb-4">
            <div className="space-y-3 pt-4">
              <Link
                href="/"
                className="block rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Marketplace
              </Link>
              <Link
                href="/dashboard"
                className="block rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/about"
                className="block rounded-lg px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
              <div className="flex gap-2 px-4 pt-4">
                <Link
                  href="/login"
                  className="flex-1 rounded-full border border-white px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-emerald-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="flex-1 rounded-full bg-white px-4 py-2 text-center text-sm font-semibold text-emerald-700 transition hover:bg-green-50"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Join
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
