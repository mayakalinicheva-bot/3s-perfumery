'use client';
import { useState } from 'react';
import { Tilt } from './Tilt';
import styles from '../app/fragrances/[slug]/Product.module.css';

export default function FragranceGallery({image,name}:{image:string;name:string}) {
  const [detail,setDetail]=useState(false);
  return <div className={styles.gallery}>
    <div className={styles.imageStage} data-detail={detail}>
      <span className={styles.specimen}>3S / OBJECT STUDY</span>
      <Tilt><img src={image} alt={`${name}${detail ? ', enlarged bottle detail' : ', full bottle'}`} width="880" height="684" /></Tilt>
      <span className={styles.imageCaption}>{detail?'02 / SURFACE & CHROME':'01 / THE OBJECT'}</span>
    </div>
    <div className={styles.views} aria-label="Product image view">
      <button type="button" onClick={()=>setDetail(false)} aria-pressed={!detail}>01 — Full bottle</button>
      <button type="button" onClick={()=>setDetail(true)} aria-pressed={detail}>02 — Detail crop</button>
    </div>
  </div>;
}
