import { SITE } from './site';
import { formatINR } from './format';

// Build a tidy, human-readable order message for WhatsApp.
// `customer` = { name, phone, address, city, pincode, notes }
// `items`    = cart items [{ name, fabric, color, size, quantity, price }]
export function buildOrderMessage({ orderId, customer, items, total }) {
  const lines = [];
  lines.push('🛍️ *New Order — Soni Paridhan*');
  lines.push(`Order ID: ${orderId}`);
  lines.push('');
  lines.push('*Items*');
  items.forEach((it, i) => {
    const opts = [it.fabric, it.color, it.size].filter(Boolean).join(' · ');
    lines.push(`${i + 1}. ${it.name}${opts ? ` (${opts})` : ''}`);
    lines.push(`   Qty ${it.quantity} × ${formatINR(it.price)} = ${formatINR(it.price * it.quantity)}`);
  });
  lines.push('');
  lines.push(`*Total: ${formatINR(total)}*  (Free Pan-India shipping)`);
  lines.push('');
  lines.push('*Delivery details*');
  lines.push(`Name: ${customer.name}`);
  lines.push(`Phone: ${customer.phone}`);
  lines.push(`Address: ${customer.address}`);
  lines.push(`City: ${customer.city}  |  PIN: ${customer.pincode}`);
  if (customer.notes) lines.push(`Notes: ${customer.notes}`);
  lines.push('');
  lines.push('Please confirm availability & payment options. Thank you! 🙏');
  return lines.join('\n');
}

// wa.me deep link with the message pre-filled.
export function whatsappOrderLink(message) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Generic "chat with us" link (no order attached).
export function whatsappChatLink(text = 'Namaskar! I have a question about Soni Paridhan kurtis.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

// Short, friendly order id like SP-7F3K2
export function makeOrderId() {
  const code = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `SP-${code}`;
}
