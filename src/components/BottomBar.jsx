import { ArrowRight, MapPin, MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { buildTelUrl, buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function BottomBar({
  shop,
  totalItems,
  totalAmount,
  currencySymbol = '₹',
  onOpenCart,
}) {
  if (totalItems > 0) {
    return (
      <div className="fixed inset-x-0 bottom-3 z-30 mx-auto max-w-xl px-4">
        <button
          type="button"
          onClick={onOpenCart}
          className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 shadow-lg transition hover:opacity-95 active:scale-[0.99]"
          style={{
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-primary-foreground)',
          }}
        >
          <div className="flex items-center gap-3 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-medium opacity-90">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
              </p>
              <p className="text-sm font-extrabold">
                {currencySymbol}
                {totalAmount}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold">
            Review &amp; Order
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 px-3 py-2 backdrop-blur-md sm:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={buildTelUrl(shop.phoneNumber)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 py-2.5 text-xs font-semibold text-stone-800"
        >
          <Phone className="h-3.5 w-3.5" style={{ color: 'var(--color-primary)' }} />
          Call
        </a>
        <a
          href={buildWhatsAppInquiryUrl(shop.whatsappNumber, shop.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold"
          style={{
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-primary-foreground)',
          }}
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <a
          href={shop.googleMapsUrl || '#store-info'}
          target={shop.googleMapsUrl ? '_blank' : undefined}
          rel={shop.googleMapsUrl ? 'noopener noreferrer' : undefined}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 py-2.5 text-xs font-semibold text-stone-800"
        >
          <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--color-accent)' }} />
          Map
        </a>
      </div>
    </div>
  );
}
