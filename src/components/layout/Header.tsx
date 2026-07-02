'use client';

import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/#why', label: 'Why Medhify' },
  { href: '/#curriculum', label: 'Curriculum' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#howitworks', label: 'How It Works' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200" style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(16px)' }}>
      <div className="max-w-[1200px] mx-auto px-10 flex items-center justify-between h-[70px]">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 no-underline">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
          >
            <span className="text-white font-display font-extrabold text-base">M</span>
          </div>
          <span className="font-display font-extrabold text-xl text-gray-900 tracking-tight">
            Medhify
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex gap-7 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors no-underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://wa.me/91"
            className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1 transition-colors no-underline"
          >
            💬 WhatsApp
          </a>
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors no-underline"
          >
            Log in
          </Link>
          <button
            className="bg-accent-500 hover:bg-accent-600 text-white border-none px-[22px] py-[11px] rounded-lg text-sm font-semibold transition-colors"
          >
            Enroll Now →
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white py-4 px-6 space-y-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-2 text-sm font-medium text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <a href="https://wa.me/91" className="text-sm font-medium text-primary-600 py-2">
              💬 WhatsApp Us
            </a>
            <button className="w-full bg-accent-500 text-white py-3 rounded-lg text-sm font-semibold">
              Enroll Now →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
