'use client';

import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import CatalogPortrait from '../components/CatalogPortrait';
import ProductGrid from '../components/ProductGrid';
import { selectProducts, type Order } from '../data/products';

import type { ScentFilter } from '../data/navigation';

export default function Home() {
  const [filter, setFilter] = useState<ScentFilter>('all');
  const [order, setOrder] = useState<Order | ''>('');
  return <main className="page">
    <FilterSidebar selected={filter} onSelect={setFilter} />
    <section className="catalog" aria-label="3S catalogue">
      <CatalogPortrait />
      <SortDropdown value={order} onChange={setOrder} />
      <ProductGrid products={selectProducts(filter, order || 'Featured')} />
    </section>
  </main>;
}
