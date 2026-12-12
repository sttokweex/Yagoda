import { CartItem } from '../redux/cart/types';
import { calcTotalPrice } from './calcTotalPrice';

export const getCartFromLS = () => {
  try {
    const data = localStorage.getItem('cart');
    const parsed: unknown = data ? JSON.parse(data) : [];
    const items = Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    const validItems = items.filter(
      (item) =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.price === 'number' &&
        typeof item.count === 'number' &&
        item.count > 0,
    );
    return {
      items: validItems,
      totalPrice: calcTotalPrice(validItems),
    };
  } catch {
    return { items: [], totalPrice: 0 };
  }
};
