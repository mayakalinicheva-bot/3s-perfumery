'use client';

import { useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';
import CatalogPortrait from '../components/CatalogPortrait';
import ProductGrid from '../components/ProductGrid';
import { prices, selectProducts, type Category, type Order } from '../data/products';

export default function Home() {
  const [category, setCategory] = useState<Category>('All');
  const [price, setPrice] = useState(0);
  const [order, setOrder] = useState<Order | ''>('');
  return <main className="page">
    <FilterSidebar category={category} price={price} onCategory={setCategory} onPrice={setPrice} />
    <section className="catalog" aria-label="3S catalogue">
      <CatalogPortrait />
      <SortDropdown value={order} onChange={setOrder} />
      <ProductGrid products={selectProducts(category, prices[price], order || 'Featured')} />
    </section>
  </main>;
}
