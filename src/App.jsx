import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useShopConfig } from './hooks/useShopConfig';
import { getShopOpenStatus } from './utils/hours';
import MaintenancePage from './components/MaintenancePage';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductCatalog from './components/ProductCatalog';
import ShopInfoSection from './components/ShopInfoSection';
import Footer from './components/Footer';
import BottomBar from './components/BottomBar';
import OrderDrawer from './components/OrderDrawer';

export default function App() {
  const { config, loading, error, reload } = useShopConfig();
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products = config?.catalog?.products || [];

  const cartSummary = useMemo(() => {
    const productMap = new Map(products.map((p) => [p.id, p]));
    const items = [];
    let totalItems = 0;
    let totalAmount = 0;
    let mrpSavings = 0;

    Object.entries(cart).forEach(([id, qty]) => {
      if (qty <= 0) return;
      const product = productMap.get(id);
      if (!product) return;
      items.push({ ...product, quantity: qty });
      totalItems += qty;
      totalAmount += product.price * qty;
      if (typeof product.mrp === 'number' && product.mrp > product.price) {
        mrpSavings += (product.mrp - product.price) * qty;
      }
    });

    return { items, totalItems, totalAmount, mrpSavings };
  }, [cart, products]);

  function handleAdd(product) {
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] || 0) + 1,
    }));
  }

  function handleDecrement(productId) {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) - 1;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return { ...prev, [productId]: nextQty };
    });
  }

  function handleClearCart() {
    setCart({});
    setIsCartOpen(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-6xl animate-pulse space-y-5">
          <div className="h-14 rounded-2xl bg-stone-200/80" />
          <div className="h-52 rounded-3xl bg-stone-200/70" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-56 rounded-2xl bg-stone-200/60" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error || !config) {
    return (
      <main className="min-h-screen bg-stone-50 flex items-center justify-center px-5">
        <div className="max-w-md rounded-2xl border border-stone-200 bg-white p-7 text-center shadow-sm">
          <h1 className="font-display text-xl font-bold text-stone-900">
            Unable to Load Storefront
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            {error || 'Please verify that public/shopConfig.json is valid JSON.'}
          </p>
          <button
            type="button"
            onClick={reload}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-stone-800"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </button>
        </div>
      </main>
    );
  }

  if (config.isSubscriptionActive === false) {
    return <MaintenancePage />;
  }

  const shop = config.shop || {};
  const openStatus = getShopOpenStatus(config.businessHours);
  const currencySymbol = shop.currencySymbol || '₹';

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <Header shop={shop} openStatus={openStatus} />

      <main className="flex-1">
        <HeroSection shop={shop} openStatus={openStatus} />

        <ProductCatalog
          catalog={config.catalog}
          shop={shop}
          cart={cart}
          onAdd={handleAdd}
          onDecrement={handleDecrement}
        />

        <ShopInfoSection shop={shop} openStatus={openStatus} />
      </main>

      <Footer shop={shop} />

      <BottomBar
        shop={shop}
        totalItems={cartSummary.totalItems}
        totalAmount={cartSummary.totalAmount}
        currencySymbol={currencySymbol}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartSummary.items}
        totalAmount={cartSummary.totalAmount}
        mrpSavings={cartSummary.mrpSavings}
        currencySymbol={currencySymbol}
        shop={shop}
        onAdd={handleAdd}
        onDecrement={handleDecrement}
        onClear={handleClearCart}
      />
    </div>
  );
}
