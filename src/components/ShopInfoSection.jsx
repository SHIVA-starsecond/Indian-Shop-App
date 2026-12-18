import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildTelUrl,
  buildWhatsAppInquiryUrl,
  formatAddress,
} from '../utils/whatsapp';

export default function ShopInfoSection({ shop, openStatus }) {
  const [copied, setCopied] = useState(false);
  const fullAddress = formatAddress(shop.address);

  async function handleCopyAddress() {
    if (!fullAddress) return;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="store-info"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      aria-labelledby="store-info-heading"
    >
      <div className="mb-5">
        <h2
          id="store-info-heading"
          className="font-display text-xl font-bold sm:text-2xl"
          style={{ color: 'var(--color-text-primary)' }}
        >
          Visit or Contact Us
        </h2>
        <p className="mt-1 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          Walk in during store hours or reach us directly on Call &amp; WhatsApp.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div
          className="rounded-2xl border border-stone-200/80 p-5 shadow-2xs"
          style={{ backgroundColor: 'var(--color-surface)' }}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--color-accent-soft)',
                  color: 'var(--color-accent)',
                }}
              >
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold">Store Address</h3>
                {shop.address?.landmark && (
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {shop.address.landmark}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-700">{fullAddress}</p>

          {shop.deliveryNote && (
            <p
              className="mt-3 rounded-xl px-3 py-2 text-xs leading-relaxed"
              style={{
                backgroundColor: 'var(--color-secondary)',
                color: 'var(--color-text-muted)',
              }}
            >
              {shop.deliveryNote}
            </p>
          )}

          <div className="mt-4 flex flex-wrap gap-2.5">
            {shop.googleMapsUrl && (
              <a
                href={shop.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition hover:opacity-95"
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'var(--color-primary-foreground)',
                }}
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={buildTelUrl(shop.phoneNumber)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
            >
              <Phone className="h-3.5 w-3.5" style={{ color: 'var(--color-primary)' }} />
              {shop.phoneNumber}
            </a>

            <a
              href={buildWhatsAppInquiryUrl(shop.whatsappNumber, shop.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div
          className="rounded-2xl border border-stone-200/80 p-5 shadow-2xs"
          style={{ backgroundColor: 'var(--color-surface)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                }}
              >
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold">Business Hours</h3>
                <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                  {openStatus.detail}
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                openStatus.isOpen
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-rose-50 text-rose-700 ring-1 ring-rose-200'
              }`}
            >
              {openStatus.label}
            </span>
          </div>

          <dl className="mt-4 divide-y divide-stone-100 text-sm">
            {openStatus.orderedDays.map((day) => (
              <div
                key={day.key}
                className={`flex items-center justify-between py-2 ${
                  day.isToday ? 'font-semibold' : ''
                }`}
              >
                <dt className="flex items-center gap-2 text-stone-700">
                  <span>{day.label}</span>
                  {day.isToday && (
                    <span
                      className="rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                      style={{
                        backgroundColor: 'var(--color-primary-soft)',
                        color: 'var(--color-primary)',
                      }}
                    >
                      Today
                    </span>
                  )}
                </dt>
                <dd
                  className={
                    day.config?.isClosed ? 'text-rose-600' : 'text-stone-600'
                  }
                >
                  {day.formatted}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
