'use client';

import { useEffect } from 'react';
import './SiteMotion.css';

/** Motion enhances the existing document; it never supplies layout geometry. */
export default function SiteMotion() {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose = () => {};
    const start = () => {
      dispose();
      if (preference.matches) return;
      const scope = document.body;
      const running = new Map<Element, Animation>();
      const seen = new WeakSet<Element>();
      const visible = new Set<Element>();
      const marked = new Set<HTMLElement>();
      let direction = 1;
      let previousY = window.scrollY;
      const onScroll = () => {
        const nextY = window.scrollY;
        if (Math.abs(nextY - previousY) > 2) direction = nextY >= previousY ? 1 : -1;
        previousY = nextY;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          if (!entry.isIntersecting) {
            visible.delete(node);
            running.get(node)?.cancel();
            running.delete(node);
            continue;
          }
          if (visible.has(node)) continue;
          visible.add(node);
          running.get(node)?.cancel();
          const media = node.dataset.motionKind === 'media';
          const statement = node.matches('h1,h2,h3,[data-motion-statement]');
          const delay = Number(node.dataset.motionDelay || 0);
          const distance = (media ? 30 : statement ? 26 : 14) * direction;
          // Individual translate composes with existing rotations and crop transforms.
          const frames: Keyframe[] = media
            ? [{ opacity: .35, clipPath: 'inset(0 0 12% 0)' }, { opacity: 1, clipPath: 'inset(0 0 0% 0)' }]
            : statement
              ? [{ opacity: .25, translate: `0 ${distance}px`, clipPath: 'inset(0 0 12% 0)' }, { opacity: 1, translate: '0 0', clipPath: 'inset(0 0 0% 0)' }]
              : [{ opacity: .2, translate: `0 ${distance}px` }, { opacity: 1, translate: '0 0' }];
          const animation = node.animate(frames, { duration: media ? 950 : statement ? 850 : 680, delay,
            easing: 'cubic-bezier(.16,1,.3,1)', fill: 'none' });
          running.set(node, animation);
          animation.onfinish = () => running.delete(node);
          const plays = Number(node.dataset.motionPlays || 0) + 1;
          node.dataset.motionPlays = String(plays);
        }
      }, { threshold: 0, rootMargin: '0px 0px -16px 0px' });
      const register = () => {
        const nodes = scope.querySelectorAll<HTMLElement>('main h1,main h2,main h3,main h4,main p,main small,main figcaption,main b,main dt,main dd,main button,main a,main img,main svg,main .tilt');
        let index = 0;
        for (const node of nodes) {
          if (seen.has(node) || node.closest('.sidebar, [data-motion="off"], .sr-only')) continue;
          // Animate the media frame, never an absolutely positioned crop within it.
          if (node.matches('img') && node.closest('a,.tilt')) continue;
          if (node.matches('.tilt') && node.closest('a')) continue;
          if (node.matches('a') && !node.querySelector('img,svg') && !node.textContent?.trim()) continue;
          if (node.matches('b') && node.closest('p,h1,h2,h3,h4')) continue;
          if (node.matches('small,figcaption,p,button,a,dt,dd') && node.closest('h1,h2,h3,h4')) continue;
          if (node.matches('svg') && (node.closest('a') || node.querySelector('mask'))) continue;
          if (node.matches('a') && node.querySelector('h1,h2,h3,p')) continue;
          seen.add(node);
          marked.add(node);
          node.dataset.motionKind = node.matches('img,svg,.tilt') || node.matches('a') && !!node.querySelector('img,svg') ? 'media' : 'type';
          node.dataset.motionDelay = String((index++ % 4) * 45);
          observer.observe(node);
        }
      };
      register();
      const mutations = new MutationObserver(register);
      mutations.observe(scope, { childList: true, subtree: true });
      document.documentElement.dataset.siteMotion = 'active';
      dispose = () => {
        window.removeEventListener('scroll', onScroll);
        observer.disconnect();
        mutations.disconnect();
        running.forEach(animation => animation.cancel());
        for (const node of marked) {
          delete node.dataset.motionKind;
          delete node.dataset.motionDelay;
        }
        delete document.documentElement.dataset.siteMotion;
      };
    };
    start();
    preference.addEventListener('change', start);
    return () => { preference.removeEventListener('change', start); dispose(); };
  }, []);
  return null;
}
