"use client";

import { useEffect } from "react";

/**
 * Bloquea el scroll de la página mientras hay un diálogo abierto.
 * Se aplica en <html> porque ahí vive el scroll del sitio.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [active]);
}
