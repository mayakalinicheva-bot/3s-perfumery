import Link from 'next/link';
import { Tilt } from './Tilt';
import type { Product } from '../data/products';
import styles from './ProductItem.module.css';

export default function ProductItem({ product }: { product: Product }) {
  return <li><Link className={styles.link} href={`/fragrances/${product.slug}`} aria-label={`Discover ${product.name}`}>
    <Tilt><img src={product.image} alt={product.name} width="440" height="342" /></Tilt>
    <small className={styles.label}>{product.name} ↗</small>
  </Link></li>;
}
