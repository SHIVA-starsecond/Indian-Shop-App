import { MessageCircle, Phone, Store } from 'lucide-react';
import { buildTelUrl, buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export default function Header({ shop, openStatus }) {
  const initials = (shop.shortName || shop.name || 'S')
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  return (
    <header
      className="sticky top-0 z-30 border-b border-stone-200/80 backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--color-surface) 92%, transparent)' }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          {shop.logoUrl ? (
            <img
              src={shop.logoUrl}
              alt={`${shop.name} logo`}
              className="h-10 w-10 shrink-0 rounded-xl object-cover border border-stone-200"
            />
          ) : (
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold shadow-xs"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-primary-foreground)',
              }}
              aria-hidden="true"
            >
              {initials || <Store className="h-5 w-5" />}
            </div>
          )}

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className="truncate font-display text-base font-bold sm:text-lg"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {shop.name}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                  openStatus.isOpen
                    ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                    : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    openStatus.isOpen ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                />
                {openStatus.label}
              </span>
              <span className="hidden truncate sm:inline" style={{ color: 'var(--color-text-muted)' }}>
                {shop.category}
              </span>
            </div>
          </div>
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={buildTelUrl(shop.phoneNumber)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-800 shadow-2xs transition hover:bg-stone-50 active:scale-[0.98]"
            aria-label={`Call ${shop.name}`}
          >
            <Phone className="h-4 w-4" style={{ color: 'var(--color-primary)' }} />
            <span className="hidden sm:inline">Call</span>
          </a>

          <a
            href={buildWhatsAppInquiryUrl(shop.whatsappNumber, shop.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold shadow-2xs transition hover:opacity-95 active:scale-[0.98]"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-primary-foreground)',
            }}
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
