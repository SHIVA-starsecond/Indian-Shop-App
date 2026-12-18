import { useState } from 'react';
import {
  Coffee,
  Flame,
  MessageCircle,
  Milk,
  Minus,
  Package,
  Plus,
  Sparkles,
  Wheat,
} from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

function getCategoryArtwork(category = '') {
  const lower = category.toLowerCase();
  if (lower.includes('atta') || lower.includes('rice') || lower.includes('dal')) {
    return { Icon: Wheat, bg: 'from-amber-50 to-orange-50', tint: 'text-amber-700' };
  }
  if (lower.includes('dairy') || lower.includes('breakfast')) {
    return { Icon: Milk, bg: 'from-sky-50 to-teal-50', tint: 'text-teal-700' };
  }
  if (lower.includes('spice') || lower.includes('oil')) {
    return { Icon: Flame, bg: 'from-orange-50 to-rose-50', tint: 'text-orange-600' };
  }
  if (lower.includes('snack') || lower.includes('beverage') || lower.includes('tea')) {
    return { Icon: Coffee, bg: 'from-yellow-50 to-amber-50', tint: 'text-amber-800' };
  }
  if (lower.includes('puja') || lower.includes('household')) {
    return { Icon: Sparkles, bg: 'from-purple-50 to-amber-50', tint: 'text-purple-700' };
  }
  return { Icon: Package, bg: 'from-stone-50 to-stone-100', tint: 'text-stone-600' };
}

function VegBadge({ isVeg }) {
  if (typeof isVeg !== 'boolean') return null;
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border bg-white ${
        isVeg ? 'border-emerald-600' : 'border-rose-700'
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? 'bg-emerald-600' : 'bg-rose-700'
        }`}
      />
    </span>
  );
}

export default function ProductCard({
  product,
  currencySymbol = '₹',
  quantity = 0,
  onAdd,
  onDecrement,
  shop,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const { Icon, bg, tint } = getCategoryArtwork(product.category);

  const hasDiscount =
    typeof product.mrp === 'number' && product.mrp > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
    : 0;

  const showImage = Boolean(product.imageUrl) && !imgFailed;
  const isAvailable = product.inStock !== false;

  return (
    <article
      className={`flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 transition hover:shadow-sm ${
        !isAvailable ? 'opacity-80' : ''
      }`}
      style={{ backgroundColor: 'var(--color-surface)' }}
    >
      <div>
        <div
          className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${bg} flex items-center justify-center`}
        >
          {showImage ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1.5 px-3 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 shadow-2xs ring-1 ring-stone-200/60">
                <Icon className={`h-6 w-6 ${tint}`} aria-hidden="true" />
              </div>
              <span className="line-clamp-1 text-[11px] font-medium text-stone-500">
                {product.unit}
              </span>
            </div>
          )}

          <div className="absolute left-2.5 top-2.5 flex items-center gap-1.5">
            <VegBadge isVeg={product.isVeg} />
            {discountPercent > 0 && isAvailable && (
              <span
                className="rounded-md px-1.5 py-0.5 text-[10px] font-bold text-white shadow-2xs"
                style={{ backgroundColor: 'var(--color-accent)' }}
              >
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {!isAvailable && (
            <div className="absolute inset-x-0 bottom-0 bg-stone-900/75 py-1 text-center text-[11px] font-semibold text-white">
              Currently Out of Stock
            </div>
          )}
        </div>

        <div className="p-3 sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="line-clamp-2 text-sm font-bold leading-snug sm:text-[15px]"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {product.name}
            </h3>
          </div>

          {product.localName && (
            <p className="mt-0.5 line-clamp-1 text-[11px] text-stone-500">
              {product.localName}
            </p>
          )}

          {product.description && (
            <p
              className="mt-1.5 line-clamp-2 text-xs leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {product.description}
            </p>
          )}
        </div>
      </div>

      <div className="px-3 pb-3 pt-1 sm:px-4 sm:pb-4">
        <div className="mb-2.5 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span
              className="text-base font-extrabold sm:text-lg"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {currencySymbol}
              {product.price}
            </span>
            {hasDiscount && (
              <span className="text-xs text-stone-400 line-through">
                {currencySymbol}
                {product.mrp}
              </span>
            )}
          </div>
          <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[11px] font-medium text-stone-600">
            {product.unit}
          </span>
        </div>

        {!isAvailable ? (
          <a
            href={buildWhatsAppInquiryUrl(
              shop.whatsappNumber,
              shop.name,
              `Namaste ${shop.name}! Is "${product.name} (${product.unit})" back in stock?`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-100"
          >
            <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
            Ask Availability
          </a>
        ) : quantity === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-2xs transition hover:opacity-95 active:scale-[0.98]"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-primary-foreground)',
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Order
          </button>
        ) : (
          <div
            className="flex w-full items-center justify-between rounded-xl px-1.5 py-1"
            style={{
              backgroundColor: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
            }}
          >
            <button
              type="button"
              onClick={() => onDecrement(product.id)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="flex h-7 w-8 items-center justify-center rounded-lg bg-white shadow-2xs transition hover:bg-stone-50"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="text-xs font-bold">{quantity}</span>
            <button
              type="button"
              onClick={() => onAdd(product)}
              aria-label={`Increase quantity of ${product.name}`}
              className="flex h-7 w-8 items-center justify-center rounded-lg bg-white shadow-2xs transition hover:bg-stone-50"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
