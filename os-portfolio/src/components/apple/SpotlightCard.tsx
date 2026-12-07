"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Tarjeta con una luz que sigue al cursor (resplandor interior y filo en el borde).
 * La posición viaja por variables CSS, así que mover el ratón no vuelve a renderizar nada.
 */
export function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const card = ref.current;
    if (!card || event.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  }

  return (
    <article ref={ref} onPointerMove={onPointerMove} className={`spot-card ${className}`}>
      {children}
    </article>
  );
}
