"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import { DeviceMockup } from "@/components/apple/DeviceMockup";
import type { ProjectFeature } from "@/data/portfolioData";
import type { ShotNote } from "@/data/shotNotes";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { EASE_OUT, SPRING_SNAPPY } from "@/lib/motion";

/** Tiempo que cada función se queda en pantalla durante el avance automático. */
const DWELL_MS = 7000;

export function FeatureTabs({
  features,
  deviceType,
  shot,
  caption,
  paused,
  onTogglePause,
  onSelectShot,
  onExpand,
}: {
  features: ProjectFeature[];
  deviceType: "macbook" | "iphone";
  shot: string;
  /** Nota de la captura actual: se muestra cuando no pertenece a ninguna pestaña. */
  caption: ShotNote;
  paused: boolean;
  onTogglePause: () => void;
  onSelectShot: (src: string, source: "auto" | "user") => void;
  onExpand: () => void;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(rootRef, { amount: 0.35 });
  const reduce = useReducedMotionSafe();
  const activeIndex = features.findIndex((item) => item.shot === shot);
  const canPlay = !reduce && features.length > 1;
  // Solo avanza sola mientras está en pantalla y nadie la pausó.
  const playing = canPlay && inView && !paused;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = (activeIndex + 1) % features.length;
      onSelectShot(features[next].shot, "auto");
    }, DWELL_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, features, onSelectShot, playing]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = features.length - 1;
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    onSelectShot(features[next].shot, "user");
    tabRefs.current[next]?.focus();
  }

  const panelId = `${id}-panel`;

  return (
    <div
      ref={rootRef}
      className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center"
    >
      <div className="relative z-10 min-w-0">
        <div className="grid gap-2" role="tablist" aria-label="Funciones" aria-orientation="vertical">
          {features.map((item, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${item.id}`}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected || (activeIndex === -1 && index === 0) ? 0 : -1}
                onClick={() => onSelectShot(item.shot, "user")}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`relative min-h-12 w-full rounded-2xl border border-white/10 px-4 py-3 text-left text-sm transition-colors duration-200 ${
                  selected ? "font-semibold text-ink" : "text-mute hover:border-white/20 hover:text-ink"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId={`${id}-pill`}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-2xl border border-white/25 bg-white/[0.07]"
                  />
                ) : null}
                <span className="relative">{item.label}</span>
                {selected && playing ? (
                  <span className="absolute inset-x-4 bottom-2 h-0.5 overflow-hidden rounded-full bg-white/15">
                    <motion.span
                      className="block h-full origin-left bg-white"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: DWELL_MS / 1000, ease: "linear" }}
                    />
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Todas las descripciones ocupan la misma celda: al cambiar no se mueve nada de lo que sigue. */}
        <div id={panelId} role="tabpanel" className="mt-5 grid max-w-xl">
          {features.map((item, index) => {
            const active = index === activeIndex;
            return (
              <motion.p
                key={item.id}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 text-base leading-relaxed text-mute ${
                  active ? "" : "pointer-events-none select-none"
                }`}
                initial={false}
                animate={{ opacity: active ? 1 : 0, y: active ? 0 : 8 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              >
                {item.detail}
              </motion.p>
            );
          })}
          <motion.p
            aria-hidden={activeIndex !== -1}
            className={`col-start-1 row-start-1 text-base leading-relaxed text-mute ${
              activeIndex === -1 ? "" : "pointer-events-none select-none"
            }`}
            initial={false}
            animate={{ opacity: activeIndex === -1 ? 1 : 0, y: activeIndex === -1 ? 0 : 8 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
          >
            <strong className="font-semibold text-ink">{caption.title}.</strong> {caption.detail}
          </motion.p>
        </div>

        {canPlay ? (
          <button
            type="button"
            onClick={onTogglePause}
            className="mt-5 inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 px-3.5 text-[13px] text-mute transition-colors duration-200 hover:border-white/30 hover:text-ink"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
              {paused ? <path d="M3 1.8v8.4a.5.5 0 0 0 .77.42l6.4-4.2a.5.5 0 0 0 0-.84l-6.4-4.2A.5.5 0 0 0 3 1.8Z" /> : <path d="M2.5 1.5h2.4v9H2.5zM7.1 1.5h2.4v9H7.1z" />}
            </svg>
            {paused ? "Reanudar recorrido" : "Pausar recorrido"}
          </button>
        ) : null}
      </div>

      <div className="relative z-0 mx-auto w-full min-w-0 max-w-4xl">
        <DeviceMockup
          src={shot}
          alt={activeIndex === -1 ? caption.title : features[activeIndex].label}
          deviceType={deviceType}
          onExpand={onExpand}
        />
      </div>
    </div>
  );
}
