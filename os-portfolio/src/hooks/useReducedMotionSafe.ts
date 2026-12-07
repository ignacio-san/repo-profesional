"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Preferencia de «reducir movimiento» para decidir qué se dibuja.
 * Durante la hidratación vale false, igual que en el HTML ya generado, y se
 * actualiza justo después: así el servidor y el navegador pintan lo mismo.
 * Para lógica que no cambia el HTML (efectos, eventos) basta `useReducedMotion`.
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const [safe, setSafe] = useState(false);

  useEffect(() => {
    setSafe(Boolean(reduce));
  }, [reduce]);

  return safe;
}
