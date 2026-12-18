export function sanitizeDigits(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

export function buildTelUrl(phoneNumber) {
  const cleaned = String(phoneNumber || '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '#';
}

export function buildWhatsAppInquiryUrl(whatsappNumber, shopName, customMessage) {
  const digits = sanitizeDigits(whatsappNumber);
  if (!digits) return '#';
  const text =
    customMessage ||
    `Namaste ${shopName || ''}! I would like to inquire about products at your shop.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildWhatsAppOrderUrl({
  whatsappNumber,
  shopName,
  currencySymbol = '₹',
  items = [],
  total = 0,
  mrpSavings = 0,
  customerName = '',
  deliveryType = 'delivery',
  address = '',
  notes = '',
}) {
  const digits = sanitizeDigits(whatsappNumber);
  if (!digits) return '#';

  const lines = [
    `Namaste *${shopName || 'Shop'}*!`,
    `I would like to place an order:`,
    '',
  ];

  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    lines.push(
      `${index + 1}. *${item.name}* (${item.unit}) × ${item.quantity} = ${currencySymbol}${lineTotal}`
    );
  });

  lines.push('');
  lines.push(`*Order Total: ${currencySymbol}${total}*`);
  if (mrpSavings > 0) {
    lines.push(`(MRP Savings: ${currencySymbol}${mrpSavings})`);
  }

  lines.push('');
  lines.push(
    `*Fulfillment:* ${deliveryType === 'pickup' ? 'Store Pickup' : 'Home Delivery'}`
  );
  if (customerName.trim()) {
    lines.push(`*Customer:* ${customerName.trim()}`);
  }
  if (deliveryType !== 'pickup' && address.trim()) {
    lines.push(`*Delivery Address:* ${address.trim()}`);
  }
  if (notes.trim()) {
    lines.push(`*Note:* ${notes.trim()}`);
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function formatAddress(address = {}) {
  return [
    address.line1,
    address.line2,
    [address.city, address.state, address.pincode].filter(Boolean).join(', '),
  ]
    .filter(Boolean)
    .join(', ');
}
