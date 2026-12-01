import React from 'react';
import { CONTACT_INFO } from '../data/products';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5DDD0] bg-[#FAF7F2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#ust"
          className="font-serif text-xl font-semibold tracking-tight text-[#241D17] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B5E3C]"
        >
          {CONTACT_INFO.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Ana gezinme"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4F43]"
        >
          <a
            href="#koleksiyon"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#241D17] hover:underline underline-offset-4"
          >
            Koleksiyon
          </a>
          <a
            href="#teslimat"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#241D17] hover:underline underline-offset-4"
          >
            Atölye & Teslimat
          </a>
          <a
            href="#iletisim"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#241D17] hover:underline underline-offset-4"
          >
            İletişim
          </a>
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#241D17] hover:underline underline-offset-4"
          >
            Instagram
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <a
            href="#koleksiyon"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2A2018] px-4 py-2 text-xs font-semibold text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#433326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] sm:text-sm"
          >
            Ürünleri İncele
          </a>
        </div>
      </div>
    </header>
  );
};
