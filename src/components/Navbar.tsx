"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14">
        <Link href="/" className="font-bold text-lg" onClick={() => setOpen(false)}>
          🐦 BirdType
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-6 text-sm">
          <Link href="/quiz" className="hover:text-accent transition-colors">Quiz</Link>
          <Link href="/gallery" className="hover:text-accent transition-colors">Gallery</Link>
          <Link href="/community" className="hover:text-accent transition-colors">Community</Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/20 px-4 pb-4 space-y-2">
          <Link href="/quiz" className="block py-2" onClick={() => setOpen(false)}>Quiz</Link>
          <Link href="/gallery" className="block py-2" onClick={() => setOpen(false)}>Gallery</Link>
          <Link href="/community" className="block py-2" onClick={() => setOpen(false)}>Community</Link>
        </div>
      )}
    </nav>
  );
}
