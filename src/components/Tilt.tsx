import type { PointerEvent, ReactNode } from 'react';

function follow(event: PointerEvent<HTMLSpanElement>) {
  if(event.pointerType !== 'mouse' || !matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) return;
  const node = event.currentTarget;
  const box = node.getBoundingClientRect();
  node.style.setProperty('--yaw', ((event.clientX-box.left)/box.width*14-7)+'deg');
  node.style.setProperty('--pitch', (7-(event.clientY-box.top)/box.height*14)+'deg');
}

export function Tilt({children}:{children:ReactNode}) {
  return <span className="tilt" onPointerMove={follow} onPointerLeave={e=>e.currentTarget.removeAttribute('style')}>{children}</span>;
}
