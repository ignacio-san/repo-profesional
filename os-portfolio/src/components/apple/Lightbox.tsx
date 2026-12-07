"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { describeShot } from "@/data/shotNotes";
import { useScrollLock } from "@/hooks/useScrollLock";
import { EASE_OUT, EASE_SHEET } from "@/lib/motion";

/** La captura nueva entra desde el lado hacia el que se avanza. */
const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 48, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.4, ease: EASE_OUT } },
  exit: (direction: number) => ({ opacity: 0, x: direction * -32, transition: { duration: 0.16 } }),
};

const roundButton =
  "h-10 w-10 place-items-center rounded-full bg-white/10 text-ink backdrop-blur-md transition-colors hover:bg-white/20";

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path
        d={direction === "left" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Galería a pantalla completa de las capturas de un proyecto.
 * Flechas del teclado o deslizar para moverse; Esc o tocar fuera para cerrar.
 */
export function Lightbox({
  shots,
  index,
  label,
  onIndexChange,
  onClose,
}: {
  shots: string[];
  /** Captura abierta. Con null la galería está cerrada. */
  index: number | null;
  label: string;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const [mounted, setMounted] = useState(false);
  const [direction, setDirection] = useState(1);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useScrollLock(open);

  useEffect(() => {
    setMounted(true);
  }, []);

  const go = useCallback(
    (step: 1 | -1) => {
      if (index === null) return;
      setDirection(step);
      onIndexChange((index + step + shots.length) % shots.length);
    },
    [index, onIndexChange, shots.length],
  );

  // Teclado: flechas para moverse, Esc para cerrar y Tab sin salir del diálogo.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      } else if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = [...dialog.querySelectorAll<HTMLElement>("button")].filter((node) => node.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const current = document.activeElement;
        if (!dialog.contains(current) || (event.shiftKey && current === first)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, open]);

  // El foco entra al botón de cerrar y, al salir, vuelve a donde estaba.
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      closeRef.current?.focus();
      return;
    }
    returnFocus.current?.focus({ preventScroll: true });
    returnFocus.current = null;
  }, [open]);

  // Las capturas vecinas se cargan por adelantado para que el cambio sea inmediato.
  useEffect(() => {
    if (index === null) return;
    for (const step of [1, -1]) {
      const image = new Image();
      image.src = shots[(index + step + shots.length) % shots.length];
    }
  }, [index, shots]);

  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -70 || info.velocity.x < -500) go(1);
    else if (info.offset.x > 70 || info.velocity.x > 500) go(-1);
  }

  if (!mounted) return null;

  const src = index !== null ? shots[index] : null;
  const note = src ? describeShot(src) : null;

  return createPortal(
    <AnimatePresence>
      {index !== null && src && note ? (
        <motion.div
          key="lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Galería de ${label}`}
          className="fixed inset-0 z-[95] flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-black/85 backdrop-blur-xl" onClick={onClose} />

          <div className="relative flex items-center justify-between px-4 py-3 md:px-6">
            <p className="text-[13px] tabular-nums text-mute">
              {index + 1} / {shots.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar galería"
              className={`grid ${roundButton}`}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="m3 3 8 8M11 3l-8 8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <motion.div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20"
            initial={{ scale: 0.96 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE_SHEET }}
            onClick={onClose}
          >
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.img
                key={src}
                src={src}
                alt={`${note.title}. ${note.detail}`}
                draggable={false}
                custom={direction}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={onDragEnd}
                onClick={(event) => event.stopPropagation()}
                className="max-h-full max-w-full cursor-grab touch-pan-y rounded-2xl object-contain shadow-[0_30px_100px_rgba(0,0,0,0.6)] active:cursor-grabbing"
              />
            </AnimatePresence>
            <button
              type="button"
              aria-label="Captura anterior"
              onClick={(event) => {
                event.stopPropagation();
                go(-1);
              }}
              className={`absolute left-6 top-1/2 hidden -translate-y-1/2 md:grid ${roundButton}`}
            >
              <Arrow direction="left" />
            </button>
            <button
              type="button"
              aria-label="Captura siguiente"
              onClick={(event) => {
                event.stopPropagation();
                go(1);
              }}
              className={`absolute right-6 top-1/2 hidden -translate-y-1/2 md:grid ${roundButton}`}
            >
              <Arrow direction="right" />
            </button>
          </motion.div>

          <div className="relative flex items-center justify-center gap-4 px-4 pb-6 pt-4 md:px-6">
            <button type="button" aria-label="Captura anterior" onClick={() => go(-1)} className={`grid shrink-0 md:hidden ${roundButton}`}>
              <Arrow direction="left" />
            </button>
            <div className="min-w-0 max-w-xl text-center" aria-live="polite">
              <p className="text-[15px] font-semibold text-ink">{note.title}</p>
              <p className="mt-1 text-sm leading-snug text-mute">{note.detail}</p>
            </div>
            <button type="button" aria-label="Captura siguiente" onClick={() => go(1)} className={`grid shrink-0 md:hidden ${roundButton}`}>
              <Arrow direction="right" />
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
