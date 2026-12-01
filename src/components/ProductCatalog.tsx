import React, { useState } from 'react';
import { Coffee, ShoppingBag } from 'lucide-react';
import { CATEGORIES, Product, ProductCategory, PRODUCTS } from '../data/products';

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
}

const formatPrice = (value: number) =>
  new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);

export const ProductCatalog: React.FC<ProductCatalogProps> = ({ onSelectProduct }) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Tümü');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProducts =
    selectedCategory === 'Tümü'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === selectedCategory);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="koleksiyon" className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col gap-6 border-b border-[#E5DDD0] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-widest uppercase text-[#8B5E3C]">
              Özenle Seçilmiş Parçalar
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-[#241D17] sm:text-4xl">
              Konsept Koleksiyonumuz
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Ürün kategorileri"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-[#F2ECE2] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] sm:text-sm ${
                    isActive
                      ? 'bg-[#241D17] text-[#FAF7F2] shadow-sm'
                      : 'text-[#5E4F43] hover:bg-[#E8DFD1] hover:text-[#241D17]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const hasImageError = Boolean(failedImages[product.id]);

            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD0] bg-white transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* 4:3 Product Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DC]">
                  {!hasImageError ? (
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => handleImageError(product.id)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F3ECE1] to-[#E6DAC8] p-6 text-center text-[#6B5A4C]">
                      <Coffee className="h-8 w-8 text-[#8B5E3C]" aria-hidden="true" />
                      <span className="font-serif text-lg font-medium text-[#241D17]">
                        {product.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Unboxed Metadata (Zero-Pill Rule) */}
                    <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#8B5E3C]">
                      <span>{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-[#78685A]">{product.materialNote}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#241D17]">
                      {product.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5E4F43] line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  {/* Card Footer: Price + Order Action */}
                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFE8DC] pt-4">
                    <div className="shrink-0">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-[#7C6B5D]">
                        Fiyat
                      </span>
                      <span className="tabular-nums text-xl font-semibold text-[#241D17]">
                        {formatPrice(product.price)} TL
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#241D17] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8B5E3C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] sm:text-sm"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Sipariş Oluştur</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
