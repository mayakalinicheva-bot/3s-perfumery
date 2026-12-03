import { Tilt } from './Tilt';
import type { Product } from '../data/products';

export default function ProductItem({ product }: { product: Product }) {
  return <li><Tilt><img src={product.image} alt={product.name} width="440" height="342" /></Tilt></li>;
}
