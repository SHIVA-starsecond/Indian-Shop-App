# Indian Shop App — Reusable Mobile-First Storefront Template

A modern, mobile-first React + Tailwind CSS storefront template built for local Indian shops (kirana stores, bakeries, sweet shops, pharmacies, boutiques, hardware stores, and more).

Every shop detail—branding, phone & WhatsApp numbers, address, Google Maps link, weekly business hours, theme colors, product catalog, and subscription status—is loaded dynamically from a single [`public/shopConfig.json`](./public/shopConfig.json) file.

## Features

- **Single-File Customization (`public/shopConfig.json`)**: Clone the repo or swap `dist/shopConfig.json` without editing React code.
- **Subscription Maintenance Gate (`isSubscriptionActive`)**: Set `"isSubscriptionActive": false` in `shopConfig.json` to display a clean *"Website temporarily unavailable for maintenance"* screen.
- **Dynamic Theme Colors**: Update `themeColors` in `shopConfig.json` to re-theme buttons, badges, backgrounds, and mobile browser theme color via CSS custom properties.
- **Live Open / Closed Badge**: Automatically calculates store status in the configured timezone (`Asia/Kolkata` by default) from weekly `businessHours`.
- **WhatsApp Order Cart**: Customers browse by category or search (including Hinglish/local product names), build an order list with `₹` pricing and MRP savings, and send a formatted itemized order directly to the shopkeeper's WhatsApp.
- **One-Tap Indian Shop Actions**: Call shop, WhatsApp inquiry, copy address, and open Google Maps directions.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Customizing for a New Shopkeeper

Edit [`public/shopConfig.json`](./public/shopConfig.json):

| Key | Description |
| --- | --- |
| `isSubscriptionActive` | Boolean (`true` = live storefront, `false` = maintenance screen) |
| `shop.name`, `shop.tagline`, `shop.category` | Store identity & banner copy |
| `shop.phoneNumber` | Display phone number and `tel:` link (e.g. `"+91 98765 43210"`) |
| `shop.whatsappNumber` | Country code + digits without `+` for `wa.me` links (e.g. `"919876543210"`) |
| `shop.address`, `shop.googleMapsUrl` | Full street address, landmark, and direct Google Maps link |
| `businessHours.timezone` & `schedule` | IANA timezone (`"Asia/Kolkata"`) and `monday`–`sunday` `{ open, close, isClosed }` |
| `themeColors` | Hex colors for `primary`, `primaryHover`, `primaryForeground`, `secondary`, `accent`, `background`, `surface`, `textPrimary`, `textMuted` |
| `catalog.categories` & `catalog.products` | Categories and product items (`id`, `name`, `localName`, `category`, `price`, `mrp`, `unit`, `description`, `imageUrl`, `isVeg`, `inStock`, `featured`) |
