import type { Product } from '../data/products';
import ProductItem from './ProductItem';

export default function ProductGrid({ products }: { products: Product[] }) {
  return <>
    <span className="sr-only" role="status">{products.length} products</span>
    <ul className="products" aria-label="Products">
      {products.map(product => <ProductItem key={product.slug} product={product} />)}
    </ul>
  </>;
}
