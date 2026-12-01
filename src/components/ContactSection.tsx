import React, { useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/products';

export const ContactSection: React.FC = () => {
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [emailSentNotice, setEmailSentNotice] = useState(false);

  const mailtoComposeUrl = `mailto:${CONTACT_INFO.emailDisplay}?subject=${encodeURIComponent(
    `Harika Bir Konsept İletişim Talebi${senderName ? ` - ${senderName}` : ''}`,
  )}&body=${encodeURIComponent(senderMessage || 'Merhaba, ürünleriniz hakkında bilgi almak istiyorum.')}`;

  return (
    <>
      {/* Story & Store Delivery Information */}
      <section
        id="teslimat"
        className="border-t border-[#E5DDD0] bg-[#F2ECE2] py-14 sm:py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-widest text-[#8B5E3C]">
              Atölye & Teslimat Güvencesi
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#241D17] sm:text-4xl">
              Özenli Paketleme, Kırılmaya Karşı Tam Koruma
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#5E4F43] sm:text-base">
              Gebze atölyemizden çıkan her seramik, porselen ve cam ürün; özel darbe emici
              koruyucular ve şık hediye kutulama seçeneğiyle Türkiye’nin dört bir yanına
              güvenle ulaştırılır.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-xl border border-[#DFD4C4] bg-[#FAF7F2] p-5">
              <MapPin className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#241D17]">
                Mağaza & Atölye
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E4F43]">
                {CONTACT_INFO.locationTitle}. Koleksiyon parçalarını yakından incelemek veya
                elden teslim almak için randevu oluşturabilirsiniz.
              </p>
            </div>

            <div className="rounded-xl border border-[#DFD4C4] bg-[#FAF7F2] p-5">
              <PackageCheck className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-[#241D17]">
                Teslimat & Hediye Notu
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5E4F43]">
                {CONTACT_INFO.deliverySummary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Channel Contact Cards & Footer */}
      <footer id="iletisim" className="border-t border-[#E5DDD0] bg-[#FAF7F2] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#8B5E3C]">
                Çoklu İletişim Kanalları
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#241D17] sm:text-4xl">
                Bize Her Kanaldan Ulaşın
              </h2>
            </div>
            <p className="text-sm text-[#5E4F43]">
              Özel konsept talepleri, toplu hediye siparişleri ve stok bilgisi için buradayız.
            </p>
          </div>

          {/* 5 Contact Channel Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 transition-colors duration-150 hover:border-[#8B5E3C] hover:bg-[#FDFBF7]"
            >
              <Instagram className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#7C6B5D]">
                  Instagram
                </p>
                <p className="mt-1 text-sm font-semibold text-[#241D17] group-hover:underline">
                  {CONTACT_INFO.instagramHandle}
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 transition-colors duration-150 hover:border-[#3B6B4C] hover:bg-[#FDFBF7]"
            >
              <MessageCircle className="h-5 w-5 text-[#3B6B4C]" aria-hidden="true" />
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#7C6B5D]">
                  WhatsApp Destek
                </p>
                <p className="mt-1 text-sm font-semibold text-[#241D17] group-hover:underline">
                  Sipariş & Destek Hattı
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="group flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 transition-colors duration-150 hover:border-[#8B5E3C] hover:bg-[#FDFBF7]"
            >
              <Phone className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#7C6B5D]">
                  Telefon Hattı
                </p>
                <p className="tabular-nums mt-1 text-sm font-semibold text-[#241D17] group-hover:underline">
                  {CONTACT_INFO.phoneDisplay}
                </p>
              </div>
            </a>

            <a
              href={CONTACT_INFO.emailHref}
              className="group flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 transition-colors duration-150 hover:border-[#8B5E3C] hover:bg-[#FDFBF7]"
            >
              <Mail className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#7C6B5D]">
                  E-posta
                </p>
                <p className="mt-1 truncate text-sm font-semibold text-[#241D17] group-hover:underline">
                  {CONTACT_INFO.emailDisplay}
                </p>
              </div>
            </a>

            <a
              href="#teslimat"
              className="group flex flex-col justify-between rounded-xl border border-[#E5DDD0] bg-white p-5 transition-colors duration-150 hover:border-[#8B5E3C] hover:bg-[#FDFBF7]"
            >
              <MapPin className="h-5 w-5 text-[#8B5E3C]" aria-hidden="true" />
              <div className="mt-4">
                <p className="text-xs font-medium uppercase tracking-wider text-[#7C6B5D]">
                  Konum & Teslimat
                </p>
                <p className="mt-1 text-sm font-semibold text-[#241D17] group-hover:underline">
                  Gebze / Türkiye Kargo
                </p>
              </div>
            </a>
          </div>

          {/* Quick Email Contact Form Card */}
          <div className="mt-8 rounded-2xl border border-[#E5DDD0] bg-[#F2ECE2] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <h3 className="font-serif text-2xl font-semibold text-[#241D17]">
                  E-posta İletişim Formu
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5E4F43]">
                  Özel davet masası kurguları, kurumsal hediye kutuları veya sorularınız için
                  mesajınızı hazırlayıp doğrudan e-posta istemcinizle gönderebilirsiniz.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 lg:col-span-7">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Adınız Soyadınız"
                  aria-label="Adınız Soyadınız"
                  className="sm:col-span-4 rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-sm text-[#241D17] placeholder:text-[#9A8B7C] focus:border-[#8B5E3C] focus:outline-none"
                />
                <input
                  type="text"
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Mesajınız veya merak ettiğiniz ürün..."
                  aria-label="E-posta mesajınız"
                  className="sm:col-span-5 rounded-lg border border-[#D8CBB9] bg-white px-3.5 py-2.5 text-sm text-[#241D17] placeholder:text-[#9A8B7C] focus:border-[#8B5E3C] focus:outline-none"
                />
                <a
                  href={mailtoComposeUrl}
                  onClick={() => setEmailSentNotice(true)}
                  className="sm:col-span-3 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#241D17] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] whitespace-nowrap transition-colors hover:bg-[#8B5E3C]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>E-posta Gönder</span>
                </a>

                {emailSentNotice && (
                  <div className="sm:col-span-12 flex items-center gap-2 text-xs font-medium text-[#364827]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      E-posta taslağınız {CONTACT_INFO.emailDisplay} adresi için hazırlandı.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E5DDD0] pt-6 text-xs text-[#78685A] sm:flex-row">
            <p>© {new Date().getFullYear()} {CONTACT_INFO.brandName}. Tüm hakları saklıdır.</p>
            <p>Sunum, Sürpriz ve Hediyeye Dair Her Şey</p>
          </div>
        </div>
      </footer>
    </>
  );
};
