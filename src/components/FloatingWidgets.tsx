import React, { useState } from 'react';
import {
  ChevronUp,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  X,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/products';

interface FloatingWidgetsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  isPlaying,
  onTogglePlay,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
      {/* Expanded Multi-Channel Contact Menu Card */}
      {isOpen && (
        <div
          role="region"
          aria-label="Hızlı iletişim kanalları"
          className="w-72 rounded-2xl border border-[#DFD4C4] bg-[#FAF7F2] p-3.5 shadow-xl sm:w-80"
        >
          <div className="flex items-center justify-between border-b border-[#E5DDD0] pb-2.5">
            <div>
              <p className="font-serif text-lg font-semibold text-[#241D17]">
                {CONTACT_INFO.brandName}
              </p>
              <p className="text-[11px] text-[#78685A]">Hızlı Sipariş ve İletişim Kanalları</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="İletişim menüsünü kapat"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5E4F43] hover:bg-[#EFE7DB]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#241D17] transition-colors hover:bg-[#EFE7DB]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#3B6B4C]" aria-hidden="true" />
              <span className="truncate">WhatsApp Sipariş & Destek</span>
            </a>

            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#241D17] transition-colors hover:bg-[#EFE7DB]"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#8B5E3C]" aria-hidden="true" />
              <span className="truncate">Instagram · {CONTACT_INFO.instagramHandle}</span>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#241D17] transition-colors hover:bg-[#EFE7DB]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#8B5E3C]" aria-hidden="true" />
              <span className="tabular-nums truncate">Hemen Ara · {CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#241D17] transition-colors hover:bg-[#EFE7DB]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#8B5E3C]" aria-hidden="true" />
              <span className="truncate">E-posta · {CONTACT_INFO.emailDisplay}</span>
            </a>

            <a
              href="#teslimat"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#241D17] transition-colors hover:bg-[#EFE7DB]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#8B5E3C]" aria-hidden="true" />
              <span className="truncate">Mağaza & Teslimat Bilgisi</span>
            </a>
          </div>
        </div>
      )}

      {/* Compact Bottom-Right Floating Controls (Respecting 15% Mobile Sticky Cap) */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Arka plan müziğini durdur' : 'Arka plan müziğini çal'}
          title={isPlaying ? 'Müziği Durdur' : 'Müziği Çal'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFD4C4] bg-[#FAF7F2] text-[#241D17] shadow-md transition-colors duration-150 hover:bg-[#F2ECE2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 text-[#8B5E3C]" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5 text-[#8B5E3C]" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#241D17] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] shadow-md whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8B5E3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>İletişim Kanalları</span>
          <ChevronUp
            className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
