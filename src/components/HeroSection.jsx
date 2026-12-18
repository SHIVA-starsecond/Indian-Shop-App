import { Clock, MapPin, ShoppingBag, Sparkles } from 'lucide-react';

export default function HeroSection({ shop, openStatus }) {
  const highlights = Array.isArray(shop.highlights) ? shop.highlights : [];
  const cityLine = [shop.address?.line2, shop.address?.city].filter(Boolean).join(', ');

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-4 pb-2 sm:px-6 sm:pt-6">
      <div
        className="relative overflow-hidden rounded-3xl border border-stone-200/80 p-5 sm:p-8"
        style={{ backgroundColor: 'var(--color-secondary)' }}
      >
        <div
          className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-20 blur-2xl"
          style={{ backgroundColor: 'var(--color-accent)' }}
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              {shop.category && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1"
                  style={{
                    backgroundColor: 'var(--color-primary-soft)',
                    color: 'var(--color-primary)',
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {shop.category}
                </span>
              )}
              {shop.establishedYear && (
                <span className="rounded-full bg-white/80 px-3 py-1 text-stone-700 ring-1 ring-stone-200/80">
                  Trusted since {shop.establishedYear}
                </span>
              )}
            </div>

            <h1
              className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-4xl"
              style={{ color: 'var(--color-text-primary)' }}
            >
              {shop.name}
            </h1>

            {shop.tagline && (
              <p
                className="mt-2 text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {shop.tagline}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm" style={{ color: 'var(--color-text-muted)' }}>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--color-primary)' }} />
                <span>
                  <strong className="font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                    {openStatus.label}
                  </strong>{' '}
                  • {openStatus.detail}
                </span>
              </span>

              {cityLine && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--color-accent)' }} />
                  <span>{cityLine}</span>
                </span>
              )}
            </div>

            {highlights.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl bg-white/90 px-3 py-1.5 text-xs font-medium text-stone-700 ring-1 ring-stone-200/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex flex-wrap gap-2.5 lg:flex-col lg:items-stretch lg:min-w-52">
            <a
              href="#catalog"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-95 active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-primary-foreground)',
              }}
            >
              <ShoppingBag className="h-4 w-4" />
              Browse Products
            </a>

            {shop.googleMapsUrl && (
              <a
                href={shop.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-stone-200 bg-white px-5 py-3 text-sm font-semibold text-stone-800 shadow-2xs transition hover:bg-stone-50 active:scale-[0.98]"
              >
                <MapPin className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
                Directions
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
