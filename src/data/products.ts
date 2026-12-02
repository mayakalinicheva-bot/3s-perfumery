import type { Edition, ScentFilter } from './navigation';

export const orders = ['Featured', 'Newest', 'Price: Low to High', 'Price: High to Low'] as const;
export type Order = typeof orders[number];

// Temporary catalogue records. Dates and whole-euro prices are fixture data.
const amounts = [95, 140, 240, 180, 75, 210, 85, 120, 90, 200, 160, 230, 80, 275, 145, 100, 185, 215, 155, 225];
export type Product = { slug: string; name: string; category: string; edition?: Edition; released: string; price: number; image: string };
export const products: Product[] = amounts.map((price, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    slug: '3s-' + number,
    name: '3S ' + number,
    category: 'Fragrances',
    released: '2026-11-' + number,
    price,
    image: '/images/bottle.webp',
  };
});
export function selectProducts(filter: ScentFilter, order: Order) {
  const result = products.filter(product => filter === 'all' || product.edition === filter);
  switch (order) {
    case 'Newest': return result.sort((a, b) => b.released.localeCompare(a.released));
    case 'Price: Low to High': return result.sort((a, b) => a.price - b.price);
    case 'Price: High to Low': return result.sort((a, b) => b.price - a.price);
    default: return result;
  }
}
