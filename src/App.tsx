/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OrderModal } from './components/OrderModal';
import { ProductCatalog } from './components/ProductCatalog';
import { BRAND_ASSETS, Product } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  // Try starting the brand song gracefully; if blocked by browser autoplay policy,
  // start gently on the first pointer interaction unless the user explicitly paused.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.loop = true;

    const tryAutoplay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Browser prevented unmuted autoplay before gesture; wait for first interaction.
      }
    };

    tryAutoplay();

    const handleFirstInteraction = async () => {
      if (userPausedRef.current || !audioRef.current || !audioRef.current.paused) {
        cleanupListeners();
        return;
      }
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        // Ignore if still blocked
      } finally {
        cleanupListeners();
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    return () => {
      cleanupListeners();
    };
  }, []);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    audio.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#241D17]">
      <audio
        ref={audioRef}
        src={BRAND_ASSETS.songUrl}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <Navbar />

      <main>
        <Hero
          isPlaying={isPlaying}
          isMuted={isMuted}
          onTogglePlay={handleTogglePlay}
          onToggleMute={handleToggleMute}
        />

        <ProductCatalog onSelectProduct={setSelectedProduct} />
      </main>

      <ContactSection />

      <FloatingWidgets isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />

      <OrderModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}
