'use client';

import Link from 'next/link';
import { useState } from 'react';
import ThemeToggle from './theme-toggle';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <span className="text-primary">🎌</span>
            <span className="hidden sm:inline">Anime Wiki</span>
            <span className="sm:hidden">Wiki</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            <Link href="/search" className="text-sm font-medium hover:text-primary transition">
              Search
            </Link>
            <Link href="/rankings" className="text-sm font-medium hover:text-primary transition">
              Rankings
            </Link>
            <a href="#genres" className="text-sm font-medium hover:text-primary transition">
              Genres
            </a>
          </div>

          {/* Right side - Theme toggle + Mobile menu */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            
            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-accent rounded-md transition"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/search" className="block px-2 py-2 rounded hover:bg-accent transition">
              Search
            </Link>
            <Link href="/rankings" className="block px-2 py-2 rounded hover:bg-accent transition">
              Rankings
            </Link>
            <a href="#genres" className="block px-2 py-2 rounded hover:bg-accent transition">
              Genres
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
