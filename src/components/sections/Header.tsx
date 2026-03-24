'use client';

import { useState } from 'react';
import { strapiImage } from '@/lib/strapi';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';

interface HeaderProps {
  data: any;
  navigationLinks: any[];
  onPresentationClick?: () => void;
}

export function Header({ data, navigationLinks, onPresentationClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  if (!data) return null;

  const burgerLinks = navigationLinks.filter((l: any) => l.burgerEnabled);
  const headerLinks = navigationLinks.filter((l: any) => l.headerEnabled);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a1924]/80 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <a href="#" className="flex-shrink-0">
          {data.logo && (
            <img
              src={strapiImage(data.logo.url)}
              alt="The Umalas Signature"
              className="h-10 md:h-14 w-auto"
            />
          )}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {headerLinks.map((link: any) => (
            <a
              key={link.id}
              href={link.href}
              className="text-white/80 hover:text-umalas-gold text-sm uppercase tracking-wider transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* PDF Button + Language + Burger */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <button
            onClick={onPresentationClick}
            className="btn btn-primary px-4 py-2 text-xs md:text-sm rounded"
          >
            {data.buttonText}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M3 6h18M3 12h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#1a1924] border-t border-white/10 animate-slideUp">
          <nav className="container py-6 flex flex-col gap-4">
            {burgerLinks.map((link: any) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-white/80 hover:text-umalas-gold text-sm uppercase tracking-wider transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
