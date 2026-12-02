import type { Edition, ScentFilter } from './navigation';

// Temporary catalogue records. Dates and whole-euro prices are fixture data.
const amounts = [95, 140, 240, 180, 75, 210, 85, 120, 90, 200, 160, 230, 80, 275, 145, 100, 185, 215, 155, 225];
const palette = [
  'blue', 'amber', 'mint', 'lavender',
  'pink', 'lime', 'blue', 'amber',
  'mint', 'lavender', 'pink', 'lime',
  'amber', 'blue', 'mint', 'pink',
  'lavender', 'lime', 'amber', 'blue',
] as const;

export type Product = { slug: string; name: string; category: string; edition?: Edition; released: string; price: number; image: string };
export const products: Product[] = amounts.map((price, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    slug: '3s-' + number,
    name: '3S ' + number,
    category: 'Fragrances',
    released: '2026-11-' + number,
    price,
    image: '/images/' + palette[index] + '.webp',
  };
});
export function selectProducts(filter: ScentFilter) {
  return filter === 'all' ? products : products.filter(product => product.edition === filter);
}
