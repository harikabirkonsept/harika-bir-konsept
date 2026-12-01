import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { CONTACT_INFO, Product } from '../data/products';

interface OrderModalProps {
  product: Product | null;
  onClose: () => void;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

export const OrderModal: React.FC<OrderModalProps> = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [addressNote, setAddressNote] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [actionStatus, setActionStatus] = useState<'shopier' | 'whatsapp' | null>(null);

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setValidationError(null);
      setActionStatus(null);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const totalPrice = product.price * quantity;

  const whatsappMessage = [
    `Merhaba ${CONTACT_INFO.brandName}, yeni bir sipariş oluşturmak istiyorum:`,
    ``,
    `Ürün: ${product.name}`,
    `Kategori: ${product.category}`,
    `Adet: ${quantity}`,
    `Toplam Tutar: ${formatPrice(totalPrice)} TL`,
    ``,
    `Ad Soyad: ${fullName.trim() || '-'}`,
    `Telefon: ${phone.trim() || '-'}`,
    `Adres / Not: ${addressNote.trim() || '-'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumberRaw}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  const validateForm = (): boolean => {
    if (!fullName.trim() || !phone.trim() || !addressNote.trim()) {
      setValidationError(
        'Lütfen siparişinizi hazırlayabilmemiz için Ad-Soyad, Telefon ve Adres/Not alanlarını doldurun.',
      );
      return false;
    }
    setValidationError(null);
    return true;
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateForm()) {
      e.preventDefault();
      return;
    }
    setActionStatus('whatsapp');
  };

  const handleShopierClick = () => {
    setValidationError(null);
    setActionStatus('shopier');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B1510]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#DFD4C4] bg-[#FAF7F2] p-5 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8B5E3C]">
              Sipariş Oluştur
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-[#241D17]"
            >
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sipariş penceresini kapat"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2D8C8] bg-[#F2ECE2] text-[#4A3D32] transition-colors hover:bg-[#E6DCCD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Product Summary & Quantity Stepper */}
        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#E5DDD0] bg-[#F3ECE2] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
              className="h-16 w-20 shrink-0 rounded-lg object-cover bg-[#E8DFD1]"
            />
            <div>
              <p className="text-xs font-medium text-[#7C6B5D]">{product.category}</p>
              <p className="tabular-nums text-base font-semibold text-[#241D17]">
                Birim: {formatPrice(product.price)} TL
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center rounded-lg border border-[#D8CBB9] bg-white">
              <button
                type="button"
                aria-label="Adedi azalt"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-10 w-10 items-center justify-center text-[#4A3D32] transition-colors hover:bg-[#F5EFE6]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="tabular-nums min-w-[2.25rem] text-center text-sm font-semibold text-[#241D17]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Adedi artır"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="inline-flex h-10 w-10 items-center justify-center text-[#4A3D32] transition-colors hover:bg-[#F5EFE6]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="text-right">
              <span className="block text-[11px] font-medium uppercase tracking-wider text-[#7C6B5D]">
                Toplam
              </span>
              <span className="tabular-nums text-lg font-bold text-[#241D17]">
                {formatPrice(totalPrice)} TL
              </span>
            </div>
          </div>
        </div>

        {/* Customer Form */}
        <form className="mt-5 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order-fullname"
                className="block text-xs font-semibold text-[#3C3026]"
              >
                Ad Soyad
              </label>
              <input
                id="order-fullname"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="Örn. Ayşe Yılmaz"
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-sm text-[#241D17] placeholder:text-[#9A8B7C] focus:border-[#8B5E3C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-phone"
                className="block text-xs font-semibold text-[#3C3026]"
              >
                Telefon Numarası
              </label>
              <input
                id="order-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                placeholder="05XX XXX XX XX"
                className="mt-1.5 w-full rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-sm text-[#241D17] placeholder:text-[#9A8B7C] focus:border-[#8B5E3C] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="order-address"
              className="block text-xs font-semibold text-[#3C3026]"
            >
              Teslimat Adresi & Sipariş Notu
            </label>
            <textarea
              id="order-address"
              rows={3}
              value={addressNote}
              onChange={(e) => {
                setAddressNote(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Açık adresiniz, hediye paketi veya kart notu talebiniz..."
              className="mt-1.5 w-full rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-sm text-[#241D17] placeholder:text-[#9A8B7C] focus:border-[#8B5E3C] focus:outline-none"
            />
          </div>

          {validationError && (
            <div
              role="alert"
              className="rounded-lg border border-[#C98A63] bg-[#FDF3EC] px-3.5 py-2.5 text-xs font-medium text-[#7A3B1E]"
            >
              {validationError}
            </div>
          )}

          {actionStatus && (
            <div className="flex items-start gap-2.5 rounded-lg border border-[#8E9B7D] bg-[#F2F6EE] px-3.5 py-2.5 text-xs font-medium text-[#364827]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {actionStatus === 'shopier'
                  ? 'Shopier ödeme sayfası yeni sekmede açıldı. Ödeme işleminizi güvenle tamamlayabilirsiniz.'
                  : 'Sipariş mesajınız WhatsApp sohbet ekranına aktarıldı. Ekibimiz en kısa sürede dönüş yapacaktır.'}
              </span>
            </div>
          )}

          {/* Dual Action Buttons: Shopier & WhatsApp */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <a
              href={product.shopierUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleShopierClick}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#241D17] px-4 py-3 text-sm font-semibold text-[#FAF7F2] whitespace-nowrap transition-colors duration-150 hover:bg-[#8B5E3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C]"
            >
              <CreditCard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Shopier ile Ödemeye Geç</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#3B6B4C] bg-[#3B6B4C] px-4 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#2F573D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B6B4C]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp ile Sipariş Gönder</span>
            </a>
          </div>

          <p className="text-center text-[11px] text-[#78685A]">
            Shopier üzerinden tüm kredi/banka kartlarıyla taksitli ödeme yapabilir veya
            bilgilerinizi doldurarak tek tıkla WhatsApp üzerinden sipariş iletebilirsiniz.
          </p>
        </form>
      </div>
    </div>
  );
};
