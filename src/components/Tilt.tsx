'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import s from './Tilt.module.css';

export function Tilt({ children }: { children: ReactNode }) {
  const frame = useRef<number | null>(null);
  const reset = (node: HTMLSpanElement) => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    node.style.setProperty('--yaw', '0deg');
    node.style.setProperty('--pitch', '0deg');
    node.style.setProperty('--lift', '0px');
    node.dataset.active = 'false';
  };
  const follow = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const node = event.currentTarget;
    const box = node.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = Math.max(-1, Math.min(1, (event.clientX - box.left) / box.width * 2 - 1));
    const y = Math.max(-1, Math.min(1, (event.clientY - box.top) / box.height * 2 - 1));
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      node.style.setProperty('--yaw', `${x * 16}deg`);
      node.style.setProperty('--pitch', `${y * -13}deg`);
      node.style.setProperty('--lift', '-7px');
      node.dataset.active = 'true';
    });
  };
  return <span className={`tilt ${s.surface}`} onPointerEnter={follow} onPointerMove={follow}
    onPointerLeave={event => reset(event.currentTarget)} onPointerCancel={event => reset(event.currentTarget)}>
    {children}
  </span>;
}
