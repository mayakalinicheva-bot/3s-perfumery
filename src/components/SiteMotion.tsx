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
        const image = (target.closest('[data-plate-surface]') || target.closest('img, svg:has(image)') || target.closest('a')?.querySelector('img') || (catalog && !target.closest('a,button') ? catalog.querySelector('.portrait') : null)) as HTMLElement | SVGElement | null;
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
          const rotation = `${-y} ${x} 0 ${Math.hypot(x, y) * 15}deg`;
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
      const resetObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) visible.delete(entry.target);
        }
      }, { rootMargin: '72px 0px' });
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const node = entry.target as HTMLElement;
          if (!entry.isIntersecting || visible.has(node)) continue;
          visible.add(node);
          if (running.has(node)) continue;
          const media = node.dataset.motionKind === 'media';
          const heading = node.matches('h1,h2,h3,h4');
          const center = entry.boundingClientRect.left + entry.boundingClientRect.width / 2;
          const distance = heading ? 78 : 40;
          const side = innerWidth < 761 ? 0 : center < innerWidth / 3 ? -1 : center > innerWidth * 2 / 3 ? 1 : 0;
          const frames = media
            ? [{ clipPath: 'inset(0 0 18% 0)', opacity: .42 }, { clipPath: 'inset(0)', opacity: 1 }]
            : [{ translate: side ? `${side * distance}px 0` : `0 ${distance}px`, opacity: .22 }, { translate: '0 0', opacity: 1 }];
          const animation = node.animate(frames, { duration: heading || media ? 1520 : 1320,
            delay: Number(node.dataset.motionDelay), easing: 'cubic-bezier(.2,.52,.22,1)', fill: 'backwards' });
          running.set(node, animation);
          animation.onfinish = () => running.delete(node);
          node.dataset.motionPlays = String(Number(node.dataset.motionPlays || 0) + 1);
        }
      }, { threshold: 0 });
      const register = () => {
        for (const node of marked) {
          if (node.isConnected) continue;
          observer.unobserve(node);
          resetObserver.unobserve(node);
          running.get(node)?.cancel();
          running.delete(node);
          visible.delete(node);
          marked.delete(node);
          seen.delete(node);
        }
        const text = 'h1,h2,h3,h4,p,small,figcaption,b,strong,dt,dd,button,a,li,span';
        const nodes = scope.querySelectorAll<HTMLElement>(`main :is(${text},img,svg:has(image))`);
        let index = 0;
        for (const node of nodes) {
          if (seen.has(node) || node.closest('.sidebar,[data-motion="off"],.sr-only')) continue;
          const media = node.matches('img,svg,.tilt,a:has([data-plate-surface])');
          if (node.matches('img') && node.closest('.tilt,[data-plate-surface]')) continue;
          if (!media && (!node.textContent?.trim() || node.querySelector('img,svg,li,h1,h2,h3,h4,p') ||
            node.parentElement?.closest('p,h1,h2,h3,h4,figcaption,button,dt,dd,small') ||
            node.matches('span,strong') && node.closest('a:not(:has(img))'))) continue;
          seen.add(node);
          marked.add(node);
          node.dataset.motionKind = media ? 'media' : 'type';
          node.dataset.motionDelay = String(index++ % 3 * 90);
          resetObserver.observe(node);
          observer.observe(node);
        }
      };
      register();
      const mutations = new MutationObserver(register);
      mutations.observe(scope, { childList: true, subtree: true });
      document.documentElement.dataset.siteMotion = 'active';
      dispose = () => {
        resetObserver.disconnect();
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
