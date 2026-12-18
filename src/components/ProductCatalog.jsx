import { useMemo, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import ProductCard from './ProductCard';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function ProductCatalog({
  catalog,
  shop,
  cart,
  onAdd,
  onDecrement,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const products = Array.isArray(catalog?.products) ? catalog.products : [];
  const categories = useMemo(() => {
    const configured = Array.isArray(catalog?.categories)
      ? catalog.categories
      : [];
    const fromProducts = products.map((p) => p.category).filter(Boolean);
    const merged = Array.from(new Set([...configured, ...fromProducts]));
    return ['All', ...merged];
  }, [catalog?.categories, products]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        product.name,
        product.localName,
        product.description,
        product.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <section
      id="catalog"
      className="mx-auto max-w-6xl px-4 py-6 sm:px-6"
      aria-labelledby="catalog-heading"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="catalog-heading"
            className="font-display text-xl font-bold sm:text-2xl"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Our Product Catalog
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Add items below and send your list directly on WhatsApp.
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search atta, ghee, dal, chai..."
            aria-label="Search products"
            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-9 pr-9 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="sticky top-[65px] z-20 -mx-4 mt-4 border-b border-stone-200/70 px-4 py-2.5 backdrop-blur-md sm:mx-0 sm:rounded-2xl sm:border sm:px-3"
        style={{ backgroundColor: 'color-mix(in srgb, var(--color-background) 92%, transparent)' }}
      >
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'shadow-2xs'
                    : 'border border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                }`}
                style={
                  active
                    ? {
                        backgroundColor: 'var(--color-primary)',
                        color: 'var(--color-primary-foreground)',
                      }
                    : undefined
                }
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center">
          <p className="font-display text-base font-bold text-stone-800">
            No matching items found
          </p>
          <p className="mt-1 text-xs text-stone-500 sm:text-sm">
            Looking for something specific? Ask us directly on WhatsApp—we stock many more daily items in store!
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
            >
              Show All Items
            </button>
            <a
              href={buildWhatsAppInquiryUrl(
                shop.whatsappNumber,
                shop.name,
                searchQuery
                  ? `Namaste ${shop.name}! Do you have "${searchQuery}" available?`
                  : undefined
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-primary-foreground)',
              }}
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Ask on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              currencySymbol={shop.currencySymbol || '₹'}
              quantity={cart[product.id] || 0}
              onAdd={onAdd}
              onDecrement={onDecrement}
              shop={shop}
            />
          ))}
        </div>
      )}
    </section>
  );
}
