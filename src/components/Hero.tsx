import React, { useState } from 'react';
import { ArrowDownRight, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/products';

interface HeroProps {
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="ust" className="border-b border-[#E7DFD3] bg-[#FAF7F2]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Column: Editorial Headline, Story, CTA, and Integrated Brand Music Player */}
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5E3C]">
              Sunum · Sürpriz · Hediyeye Dair Her Şey
            </p>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#241D17] sm:text-5xl lg:text-[3.5rem]">
              Sofralarınıza Zarafet Katan Özel Konseptler
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5E4F43] sm:text-lg">
              El boyaması seramik sunum tabakları, ince porselen Türk kahvesi fincanları ve
              zamansız züccaciye parçalarıyla günlük kahve ritüellerinizi özel anlara
              dönüştürün. Beğendiğiniz parçayı seçip Shopier güvencesiyle veya WhatsApp
              üzerinden kolayca sipariş verebilirsiniz.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#koleksiyon"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#8B5E3C] px-6 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#734C30] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
              >
                <span>Koleksiyonu Keşfet</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#D4C7B6] bg-[#F4EEE4] px-5 py-3 text-sm font-medium text-[#241D17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#B6A48D] hover:bg-[#EDE4D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
              >
                WhatsApp ile Danış
              </a>
            </div>
          </div>

          {/* Integrated Ambient Brand Song Player */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5DDD0] bg-[#F3ECE2] px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-3.5 min-w-0">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Konsept şarkısını duraklat' : 'Konsept şarkısını çal'}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#241D17] text-[#FAF7F2] transition-transform duration-150 hover:scale-[1.03] hover:bg-[#3A2E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
              >
                {isPlaying ? (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
                )}
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs font-medium text-[#8B5E3C]">
                  <Music2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">Harika Bir Konsept — Konsept Müziği</span>
                </div>
                <p className="text-sm font-medium text-[#241D17] truncate">
                  {isPlaying ? 'Arka planda çalıyor' : 'Dinlemek için oynata dokunun'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {isPlaying && (
                <div className="flex items-end gap-1 h-4" aria-hidden="true">
                  <span className="w-1 h-2 bg-[#8B5E3C] rounded-sm animate-bounce" />
                  <span
                    className="w-1 h-4 bg-[#B88A44] rounded-sm animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1 h-3 bg-[#8B5E3C] rounded-sm animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              )}

              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D9CEBF] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#4A3D32] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFE7DB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Sessiz</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ses Açık</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Prominent Front-and-Center Brand Logo Showcase */}
        <div className="lg:col-span-5 flex">
          <div className="relative flex w-full flex-col items-center justify-center rounded-2xl border border-[#E4D9C8] bg-[#F2ECE2] p-6 sm:p-8 lg:p-10">
            <div className="w-full max-w-[340px] aspect-square overflow-hidden rounded-full border-2 border-[#C89B45] bg-[#14110E] shadow-sm">
              {!logoError ? (
                <img
                  src={BRAND_ASSETS.logoUrl}
                  alt="Harika Bir Konsept resmi marka logosu — Sunum, Sürpriz ve Hediyeye Dair Her Şey"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#FAF7F2]">
                  <span className="font-serif text-3xl font-semibold text-[#E8C57B]">
                    Harika Bir Konsept
                  </span>
                  <span className="mt-2 text-xs text-[#D8CBB8]">
                    Sunum, Sürpriz ve Hediyeye Dair Her Şey
                  </span>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-[#6B5A4C]">
              <span>Özel Paketleme</span>
              <span aria-hidden="true">·</span>
              <span>Shopier Güvencesi</span>
              <span aria-hidden="true">·</span>
              <span>Hızlı Kargo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
