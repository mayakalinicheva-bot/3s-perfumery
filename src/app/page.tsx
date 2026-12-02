'use client';

import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import CatalogPortrait from '../components/CatalogPortrait';
import VisualStudies from '../components/studies/VisualStudies';
import ProductGrid from '../components/ProductGrid';
import { selectProducts } from '../data/products';

import type { ScentFilter } from '../data/navigation';

export default function Home() {
  const [filter, setFilter] = useState<ScentFilter>('all');
  return <main className="page">
    <FilterSidebar selected={filter} onSelect={setFilter} />
    <section id="objects-of-desire" className="catalog" aria-label="3S catalogue">
      <CatalogPortrait />
      <ProductGrid products={selectProducts(filter)} />
    </section>
    <VisualStudies />
  </main>;
}
