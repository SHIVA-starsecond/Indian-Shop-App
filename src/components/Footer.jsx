export default function Footer({ shop }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200/80 bg-white/70 pb-24 pt-6 sm:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-stone-800">
            © {year} {shop.name}
          </p>
          {shop.address?.city && (
            <p className="mt-0.5">
              Serving {shop.address.city}
              {shop.address.state ? `, ${shop.address.state}` : ''}
            </p>
          )}
        </div>

        <nav className="flex flex-wrap items-center gap-4">
          <a href="#catalog" className="hover:text-stone-800">
            Catalog
          </a>
          <a href="#store-info" className="hover:text-stone-800">
            Hours &amp; Location
          </a>
          {shop.googleMapsUrl && (
            <a
              href={shop.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-stone-800"
            >
              Google Maps
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
