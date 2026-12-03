'use client';
import { Archive, Doctrine, Experiments } from '../components/studies/Expansion';
import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import CatalogPortrait from '../components/CatalogPortrait';
import VisualStudies from '../components/studies/VisualStudies';
import ProductGrid from '../components/ProductGrid';
import SiteMotion from '../components/SiteMotion';
import { selectProducts } from '../data/products';

import type { ScentFilter } from '../data/navigation';

export default function Home() {
  const [filter, setFilter] = useState<ScentFilter>('all');
  return <main id="top" className="page">
    <SiteMotion />
    <FilterSidebar selected={filter} onSelect={setFilter} />
    <Doctrine />
    <section aria-label="The Excess"><VisualStudies /><Archive /><Experiments /></section>
    <section id="objects-of-desire" className="catalog" aria-label="3S catalogue">
      <CatalogPortrait />
      <ProductGrid products={selectProducts(filter)} />
    </section>
    <footer id="manifesto"><small>The House / The Manifesto</small><h2>We create objects of desire<br/>to question desire itself.</h2></footer>
  </main>;
}
