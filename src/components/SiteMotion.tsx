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
      const tiltPreference = matchMedia('(hover: hover) and (pointer: fine)');
      let tilted: HTMLElement | SVGElement | null = null;
      let companions: SVGElement[] = [];
      let tiltFrame = 0;
      const resetTilt = () => {
        cancelAnimationFrame(tiltFrame);
        tilted?.style.removeProperty('rotate');
        companions.forEach(node => node.style.removeProperty('rotate'));
        companions = [];
        tilted = null;
      };
      const moveTilt = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || !tiltPreference.matches) return;
        const target = event.target instanceof Element ? event.target : null;
        if (!target || target.closest('.tilt')) { resetTilt(); return; }
        const catalog = target.closest('.catalog');
        const image = (target.closest('img, svg:has(image)') || (catalog && !target.closest('a,button') ? catalog.querySelector('.portrait') : null)) as HTMLElement | SVGElement | null;
        if (!image) { resetTilt(); return; }
        const pair = image.closest('[data-tilt-pair]');
        const frame = pair || (image.classList.contains('portrait') ? catalog : image.closest('a, figure')) || image;
        const box = frame.getBoundingClientRect();
        if (!box.width || !box.height) return;
        if (tilted !== image) resetTilt();
        tilted = image;
        if (pair) companions = Array.from(pair.querySelectorAll<SVGElement>('svg:has(image)')).filter(node => node !== image);
        const x = Math.max(-1, Math.min(1, (event.clientX - box.left) / box.width * 2 - 1));
        const y = Math.max(-1, Math.min(1, (event.clientY - box.top) / box.height * 2 - 1));
        cancelAnimationFrame(tiltFrame);
        tiltFrame = requestAnimationFrame(() => {
          const rotation = `${-y} ${x} 0 ${Math.hypot(x, y) * 4}deg`;
          image.style.setProperty('rotate', rotation);
          companions.forEach(node => node.style.setProperty('rotate', rotation));
        });
      };
      scope.addEventListener('pointermove', moveTilt);
      scope.addEventListener('pointerleave', resetTilt);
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
            continue;
          }
          if (visible.has(node)) continue;
          visible.add(node);
          if (running.has(node)) continue;
          const media = node.dataset.motionKind === 'media';
          const statement = node.matches('h1,h2,h3,[data-motion-statement]');
          const delay = Number(node.dataset.motionDelay || 0);
          const distance = (statement ? 4 : 3) * direction;
          // Individual translate composes with existing rotations and crop transforms.
          const frames: Keyframe[] = media
            ? [{ filter: 'brightness(.96)' }, { filter: 'brightness(1)' }]
            : [{ translate: `0 ${distance}px` }, { translate: '0 0' }];
          const animation = node.animate(frames, { duration: media ? 1400 : statement ? 1300 : 1100, delay,
            easing: 'cubic-bezier(.25,.1,.25,1)', fill: 'none' });
          running.set(node, animation);
          animation.onfinish = () => running.delete(node);
          const plays = Number(node.dataset.motionPlays || 0) + 1;
          node.dataset.motionPlays = String(plays);
        }
      }, { threshold: 0, rootMargin: '100px 0px 100px 0px' });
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
        scope.removeEventListener('pointermove', moveTilt);
        scope.removeEventListener('pointerleave', resetTilt);
        resetTilt();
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
