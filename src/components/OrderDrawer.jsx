import { useState } from 'react';
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { buildWhatsAppOrderUrl } from '../utils/whatsapp';

export default function OrderDrawer({
  isOpen,
  onClose,
  items,
  totalAmount,
  mrpSavings,
  currencySymbol = '₹',
  shop,
  onAdd,
  onDecrement,
  onClear,
}) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppOrderUrl({
    whatsappNumber: shop.whatsappNumber,
    shopName: shop.name,
    currencySymbol,
    items,
    total: totalAmount,
    mrpSavings,
    customerName,
    deliveryType,
    address,
    notes,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-stone-950/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4">
          <div>
            <h2
              id="order-drawer-title"
              className="font-display text-lg font-bold text-stone-900"
            >
              Your WhatsApp Order
            </h2>
            <p className="text-xs text-stone-500">
              Review items and send directly to {shop.shortName || shop.name}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order summary"
            className="rounded-xl p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-stone-500">
              Your order list is empty.
            </p>
          ) : (
            <div className="space-y-4">
              <ul className="divide-y divide-stone-100 rounded-2xl border border-stone-200/80 px-3.5">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-stone-900">
                        {item.name}
                      </p>
                      <p className="text-xs text-stone-500">
                        {item.unit} • {currencySymbol}
                        {item.price} each
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <div className="flex items-center gap-1 rounded-xl border border-stone-200 bg-stone-50 p-0.5">
                        <button
                          type="button"
                          onClick={() => onDecrement(item.id)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-stone-700 shadow-2xs"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          aria-label={`Add one ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-stone-700 shadow-2xs"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="w-14 text-right text-sm font-bold text-stone-900">
                        {currencySymbol}
                        {item.price * item.quantity}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between rounded-2xl bg-stone-50 px-4 py-3 text-sm">
                <div>
                  <p className="font-semibold text-stone-900">Estimated Total</p>
                  {mrpSavings > 0 && (
                    <p className="text-xs font-medium text-emerald-700">
                      You save {currencySymbol}
                      {mrpSavings} on MRP
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClear}
                    className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                  <span className="text-lg font-extrabold text-stone-900">
                    {currencySymbol}
                    {totalAmount}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <span className="mb-1.5 block text-xs font-semibold text-stone-700">
                    Fulfillment Option
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: 'delivery', label: 'Home Delivery' },
                      { value: 'pickup', label: 'Store Pickup' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDeliveryType(opt.value)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          deliveryType === opt.value
                            ? 'border-transparent shadow-2xs'
                            : 'border-stone-200 bg-white text-stone-700'
                        }`}
                        style={
                          deliveryType === opt.value
                            ? {
                                backgroundColor: 'var(--color-primary-soft)',
                                color: 'var(--color-primary)',
                                borderColor: 'var(--color-primary)',
                              }
                            : undefined
                        }
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="customer-name"
                    className="mb-1 block text-xs font-semibold text-stone-700"
                  >
                    Your Name (optional)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Rahul Sharma"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
                  />
                </div>

                {deliveryType === 'delivery' && (
                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="mb-1 block text-xs font-semibold text-stone-700"
                    >
                      Delivery Address (optional)
                    </label>
                    <textarea
                      id="delivery-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat No., Street, Landmark"
                      className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-1 block text-xs font-semibold text-stone-700"
                  >
                    Special Note (optional)
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., UPI payment on delivery"
                    className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm focus:border-stone-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone-100 bg-white px-5 py-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold shadow-sm transition hover:opacity-95"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-primary-foreground)',
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Send Order on WhatsApp • {currencySymbol}
              {totalAmount}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
