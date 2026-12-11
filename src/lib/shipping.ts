import type { CartItem, Order } from '@/types/models';

const FREE_SHIPPING_MINIMUM = 5000;
const STANDARD_SHIPPING = 199;

const toCents = (amount: number) => Math.round(amount * 100);

export function getCartShipping(items: CartItem[], subtotal: number): number {
  if (items.length === 0 || toCents(subtotal) >= FREE_SHIPPING_MINIMUM) {
    return 0;
  }
  const configured = items.reduce((sum, { product, quantity }) => {
    return sum + Math.max(0, toCents(product.shippingCost ?? 0)) * quantity;
  }, 0);
  return (configured || STANDARD_SHIPPING) / 100;
}

export function getOrderAmounts(order: Order, items: CartItem[]) {
  if (order.shippingCost != null) {
    return { subtotal: (toCents(order.total) - toCents(order.shippingCost)) / 100, shippingCost: order.shippingCost };
  }
  const subtotal = items.reduce((sum, { product, quantity }) => {
    return sum + toCents(product.sellPrice || product.price || 0) * quantity;
  }, 0);
  return {
    subtotal: subtotal / 100,
    shippingCost: subtotal >= FREE_SHIPPING_MINIMUM ? 0 : STANDARD_SHIPPING / 100,
  };
}
