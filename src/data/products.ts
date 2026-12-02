export const families = ['Fragrances', 'Objects', 'Editions', 'Sets', 'Archive'] as const;
export const categories = ['All', ...families] as const;
export type Category = typeof categories[number];

export const prices = [
  { label: 'All prices', min: 0, max: Infinity },
  { label: 'Under €100', min: 0, max: 99 },
  { label: '€100–€200', min: 100, max: 200 },
  { label: 'Over €200', min: 201, max: Infinity },
] as const;
export const orders = ['Featured', 'Newest', 'Price: Low to High', 'Price: High to Low'] as const;
export type Order = typeof orders[number];

// Temporary catalogue records. Dates and whole-euro prices are fixture data.
const amounts = [95, 140, 240, 180, 75, 210, 85, 120, 90, 200, 160, 230, 80, 275, 145, 100, 185, 215, 155, 225];
export const products = amounts.map((price, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    slug: '3s-' + number,
    name: '3S ' + number,
    category: families[index % families.length],
    released: '2026-11-' + number,
    price,
    image: '/images/bottle.webp',
  };
});
export type Product = typeof products[number];

export function selectProducts(category: Category, range: typeof prices[number], order: Order) {
  const result = products.filter(p =>
    (category === 'All' || p.category === category) && p.price >= range.min && p.price <= range.max
  );
  switch (order) {
    case 'Newest': return result.sort((a, b) => b.released.localeCompare(a.released));
    case 'Price: Low to High': return result.sort((a, b) => a.price - b.price);
    case 'Price: High to Low': return result.sort((a, b) => b.price - a.price);
    default: return result;
  }
}
