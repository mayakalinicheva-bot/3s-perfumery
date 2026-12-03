import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import SiteMotion from '../components/SiteMotion';

export const metadata: Metadata = { title: '3S — Niche Perfumery', description: 'The 3S fragrance catalogue.' };
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><SiteMotion />{children}</body></html>;
}
