"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Diámetro del resplandor en píxeles. */
const SIZE = 1200;

/**
 * Resplandor que sigue al cursor por toda la página.
 * Es una sola capa de tamaño fijo que se mueve con `transform`: al mover el
 * ratón el navegador no vuelve a pintar nada, solo recoloca la capa.
 */
export function SpotlightWrapper({ children }: { children: ReactNode }) {
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = spot.current;
    if (!node) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frame = 0;
    let last = 0;
    // Posición actual y posición a la que va: la luz alcanza al cursor con suavidad.
    let x = window.innerWidth / 2;
    let y = window.innerHeight * 0.2;
    let targetX = x;
    let targetY = y;

    const place = () => {
      node.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0)`;
    };

    const step = (now: number) => {
      // El avance depende del tiempo, no de los cuadros: se ve igual a 60 Hz que a 120 Hz.
      const elapsed = last ? Math.min(64, Math.max(0, now - last)) : 16;
      const ease = still.matches ? 1 : 1 - Math.exp(-elapsed / 90);
      last = now;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      const settled = Math.abs(targetX - x) < 0.5 && Math.abs(targetY - y) < 0.5;
      if (settled) {
        x = targetX;
        y = targetY;
        last = 0;
      }
      place();
      frame = settled ? 0 : requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = requestAnimationFrame(step);
    };

    // En pantallas táctiles la capa no existe: ni se pinta ni ocupa memoria.
    const apply = () => {
      window.removeEventListener("pointermove", onMove);
      if (!fine.matches) {
        node.style.display = "none";
        node.style.opacity = "0";
        return;
      }
      node.style.display = "block";
      // Leer una medida obliga a aplicar el estado inicial: así la aparición sí se anima.
      void node.offsetWidth;
      node.style.opacity = "1";
      window.addEventListener("pointermove", onMove, { passive: true });
    };

    place();
    apply();
    fine.addEventListener("change", apply);
    return () => {
      fine.removeEventListener("change", apply);
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div
        ref={spot}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-30 hidden opacity-0 transition-opacity duration-700 will-change-transform print:!hidden"
        style={{
          width: SIZE,
          height: SIZE,
          background: "radial-gradient(closest-side, var(--spot), transparent 80%)",
        }}
      />
      {children}
    </>
  );
}
