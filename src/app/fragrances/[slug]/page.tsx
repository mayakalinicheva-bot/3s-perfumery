import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { CSSProperties } from 'react';
import { products, productDirection } from '../../../data/products';
import FragranceGallery from '../../../components/FragranceGallery';
import styles from './Product.module.css';

export function generateStaticParams() { return products.map(({slug})=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const product=products.find(item=>item.slug===slug);
  return {title:product?`${product.name} — 3S Niche Perfumery`:'Fragrance not found — 3S'};
}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const index=products.findIndex(item=>item.slug===slug);
  const product=products[index];
  if(!product) notFound();
  const direction=productDirection(product);
  const previous=products[(index+products.length-1)%products.length];
  const next=products[(index+1)%products.length];
  return <main className={styles.page} style={{'--product-accent':direction.accent} as CSSProperties}>
    <header className={styles.header}><Link className={styles.logo} href="/">3S</Link><Link href="/#objects-of-desire">← All fragrances</Link><span>{String(index+1).padStart(2,'0')} / 20</span></header>
    <div className={styles.hero}>
      <FragranceGallery image={product.image} name={product.name}/>
      <section className={styles.summary} aria-labelledby="product-name">
        <p className={styles.eyebrow}>THE SCENTS / {product.edition?.replace('-', ' ').toUpperCase()} / FRAGRANCE STUDY {String(index+1).padStart(2,'0')}</p>
        <h1 id="product-name">{product.name}</h1>
        <p className={styles.direction}>{direction.title}.</p>
        <p className={styles.family}>{direction.family} / Eau de parfum / 50 ml</p>
        <p className={styles.description}>{direction.description}</p>
        <div className={styles.price}><strong>€{product.price}</strong><span>Indicative concept price</span></div>
        <p className={styles.preview}>Concept preview. The scent direction, format and price shown here are proposals for this collection, pending confirmation. Ordering is not open.</p>
        <a className={styles.pyramidLink} href="#olfactory-direction">Explore the olfactory direction <span>↓</span></a>
      </section>
    </div>
    <section className={styles.olfactory} id="olfactory-direction" aria-labelledby="pyramid-title">
      <div className={styles.pyramidIntro}><p className={styles.eyebrow}>01 / OLFACTORY DIRECTION</p><h2 id="pyramid-title">FIRST.<br/>THEN.<br/>STILL.</h2><p>A proposed scent pyramid.<br/>An opening, a heart, a trace.</p></div>
      <div className={styles.notes}>
        {[{name:'Top',time:'THE FIRST IMPRESSION',notes:direction.top},{name:'Heart',time:'THE CENTRE OF THE SCENT',notes:direction.heart},{name:'Base',time:'WHAT REMAINS',notes:direction.base}].map((layer,i)=><div className={styles.noteLayer} key={layer.name}><div><span>0{i+1} / {layer.time}</span><h3>{layer.name}</h3></div><ul>{layer.notes.map(note=><li key={note}>{note}</li>)}</ul></div>)}
      </div>
    </section>
    <section className={styles.object}><p className={styles.eyebrow}>02 / THE OBJECT</p><h2>DESIGNED TO<br/>BE DESIRED.</h2><div><p>Transparent glass. A chrome frame. Colour before scent.</p><p>The bottle belongs to the same investigation as the fragrance: how an object catches attention, and what remains after the first impulse.</p><dl><div><dt>Collection</dt><dd>3S / The Scents</dd></div><div><dt>Reference</dt><dd>{product.slug.toUpperCase()}</dd></div><div><dt>Volume & concentration</dt><dd>50 ml / Eau de parfum — concept</dd></div></dl></div></section>
    <nav className={styles.adjacent} aria-label="Other fragrances"><Link href={`/fragrances/${previous.slug}`}><span>← PREVIOUS OBJECT</span><strong>{previous.name}</strong></Link><Link href="/#objects-of-desire">VIEW ALL 20</Link><Link href={`/fragrances/${next.slug}`}><span>NEXT OBJECT →</span><strong>{next.name}</strong></Link></nav>
  </main>;
}
