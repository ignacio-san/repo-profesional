"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { EASE_OUT } from "@/lib/motion";

/** Separa "−40%" en prefijo, número y sufijo para animar solo la cifra. */
function parse(value: string) {
  const match = value.match(/\d+(?:[.,]\d+)?/);
  if (!match || match.index === undefined) return null;
  const raw = match[0];
  const target = Number(raw.replace(",", "."));
  if (!Number.isFinite(target) || target === 0) return null;
  const decimals = /[.,]/.test(raw) ? raw.split(/[.,]/)[1].length : 0;
  const prefix = value.slice(0, match.index);
  const suffix = value.slice(match.index + raw.length);
  return { target, format: (current: number) => `${prefix}${current.toFixed(decimals)}${suffix}` };
}

/**
 * Cifra que cuenta desde cero al entrar en pantalla.
 * Si el valor no trae número ("iOS + Android"), se muestra tal cual.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const parsed = useMemo(() => parse(value), [value]);

  useEffect(() => {
    const node = ref.current;
    if (!node || !parsed) return;
    if (reduce) {
      node.textContent = value;
      return;
    }
    if (!inView) {
      node.textContent = parsed.format(0);
      return;
    }
    const controls = animate(0, parsed.target, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        node.textContent = parsed.format(latest);
      },
      // Al terminar queda el texto original, tal como está escrito en los datos.
      onComplete: () => {
        node.textContent = value;
      },
    });
    return () => controls.stop();
  }, [inView, parsed, reduce, value]);

  // Al imprimir o guardar como PDF la cifra sale con su valor real, haya contado o no.
  useEffect(() => {
    const node = ref.current;
    if (!node || !parsed) return;
    const showFinal = () => {
      node.textContent = value;
    };
    window.addEventListener("beforeprint", showFinal);
    return () => window.removeEventListener("beforeprint", showFinal);
  }, [parsed, value]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className={`tabular-nums ${className ?? ""}`}>
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
