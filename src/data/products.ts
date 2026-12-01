export type ProductCategory =
  | 'Tümü'
  | 'Sunum Tabakları'
  | 'Kahve Fincanları'
  | 'Züccaciye & Ev Eşyaları';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Tümü'>;
  description: string;
  price: number;
  image: string;
  imageAlt: string;
  materialNote: string;
  /**
   * İlgili ürünün Shopier mağaza/ödeme linkini buraya yapıştırabilirsiniz.
   * Örnek: "https://www.shopier.com/ShowProductNew/products.php?id=12345678"
   */
  shopierUrl: string;
}

export const CATEGORIES: ProductCategory[] = [
  'Tümü',
  'Sunum Tabakları',
  'Kahve Fincanları',
  'Züccaciye & Ev Eşyaları',
];

export const BRAND_ASSETS = {
  logoUrl: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_09.34.46_cba4aa8d.jpeg',
  songUrl: '/assets/aistudio/Harika_Bir_Konsept_dbd3ebcf.mp3',
};

export const CONTACT_INFO = {
  brandName: 'Harika Bir Konsept',
  instagramUrl: 'https://instagram.com/harikabirkonsept',
  instagramHandle: '@harikabirkonsept',
  whatsappUrl: 'https://wa.me/905000000000',
  whatsappNumberRaw: '905000000000',
  phoneHref: 'tel:+905000000000',
  phoneDisplay: '+90 500 000 00 00',
  emailHref: 'mailto:iletisim@harikabirkonsept.com',
  emailDisplay: 'iletisim@harikabirkonsept.com',
  locationTitle: 'Gebze, Kocaeli Atölye & Showroom',
  deliverySummary:
    'Kırılmaya karşı çift katmanlı özel korumalı kargo ile Türkiye geneli gönderim · Gebze içi aynı gün elden teslimat seçeneği.',
};

// Her ürün için Shopier ödeme linkini 'shopierUrl' alanına doğrudan yapıştırabilirsiniz.
export const PRODUCTS: Product[] = [
  {
    id: 'seramik-sunum-tabagi',
    name: 'El Boyaması Seramik Sunum Tabağı',
    category: 'Sunum Tabakları',
    description:
      'Doğal krem stoneware çamuru üzerine el işçiliğiyle uygulanan botanik desenler ve toprak tonlu kenar sırrı ile her sofraya sıcaklık katar.',
    price: 890,
    image: '/src/assets/images/product_ceramic_serving_plate_1796111172723.jpg',
    imageAlt: 'El Boyaması Seramik Sunum Tabağı traverten yüzey üzerinde',
    materialNote: '32 cm · El Boyaması Stoneware',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/el-boyamasi-seramik-sunum-tabagi',
  },
  {
    id: 'traverten-sunum-standi',
    name: 'Traverten & Ceviz İki Katlı Sunumluk',
    category: 'Sunum Tabakları',
    description:
      'Mat honlanmış doğal krem traverten tablalar ve tornalanmış ceviz ağacı gövdesiyle çay saatleri ve ikramlık sunumları için heykelsi bir odak noktası.',
    price: 1450,
    image: '/src/assets/images/product_travertine_tier_stand_1796111172669.jpg',
    imageAlt: 'Traverten ve ceviz iki katlı sunumluk',
    materialNote: 'Doğal Traverten & Masif Ceviz',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/traverten-iki-katli-sunumluk',
  },
  {
    id: 'porselen-kahve-takimi',
    name: 'Porselen Türk Kahvesi Fincan Takımı',
    category: 'Kahve Fincanları',
    description:
      'İncecik fildişi porselen dokusu ve el fırçası altın yaldız ağız detayıyla 2 kişilik özel kahve ritüeli takımı. Hediye kutusu dahildir.',
    price: 1190,
    image: '/src/assets/images/product_turkish_coffee_set_1796111173409.jpg',
    imageAlt: 'Porselen Türk Kahvesi Fincan Takımı',
    materialNote: '2 Fincan & 2 Tabak · İnce Porselen',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/porselen-turk-kahvesi-fincan-takimi',
  },
  {
    id: 'gold-kahve-su-bardagi',
    name: 'Gold Detaylı Kahve Yanı Su Bardağı',
    category: 'Kahve Fincanları',
    description:
      'İnce dikey oluklu kristal berraklığında cam gövde ve mat altın ağız bileziğiyle kahve sunumlarını zarifçe tamamlayan ikili bardak seti.',
    price: 640,
    image: '/src/assets/images/product_gold_rim_water_glass_1796111173551.jpg',
    imageAlt: 'Gold Detaylı Kahve Yanı Su Bardağı ikili set',
    materialNote: '2 Adet · El İşçiliği Gold Yaldız',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/gold-detayli-kahve-yani-su-bardagi',
  },
  {
    id: 'cam-ayakli-meyvelik',
    name: 'Cam Ayaklı Meyvelik / Sunumluk',
    category: 'Züccaciye & Ev Eşyaları',
    description:
      'Geniş oluklu çanağı ve dengeli yüksek ayağıyla masa ortasında meyve, tatlı veya dekoratif obje sunumlarını öne çıkaran zamansız parça.',
    price: 1280,
    image: '/src/assets/images/product_pedestal_fruit_bowl_1796111174384.jpg',
    imageAlt: 'Cam Ayaklı Meyvelik ve Sunumluk',
    materialNote: '28 cm Çap · Kurşunsuz Kristal Cam',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/cam-ayakli-meyvelik-sunumluk',
  },
  {
    id: 'amber-karaf-mumluk-seti',
    name: 'Amber Cam Karaf & Seramik Mumluk Seti',
    category: 'Züccaciye & Ev Eşyaları',
    description:
      'El üfleme sıcak amber cam sürahi ve krem mat seramik kaplı doğal balmumu mumun uyumuyla yaşam alanlarına dingin bir akşam atmosferi taşır.',
    price: 980,
    image: '/src/assets/images/product_glass_carafe_candle_set_1796111175756.jpg',
    imageAlt: 'Amber Cam Karaf ve Seramik Mumluk Seti',
    materialNote: '850 ml Karaf & El Yapımı Mum',
    shopierUrl: 'https://www.shopier.com/harikabirkonsept/amber-cam-karaf-mumluk-seti',
  },
];
