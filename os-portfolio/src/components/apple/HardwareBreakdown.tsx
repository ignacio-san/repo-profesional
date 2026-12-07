"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useId, useState } from "react";
import type { Hotspot } from "@/data/portfolioData";
import { EASE_OUT, EASE_SHEET, SPRING_SNAPPY } from "@/lib/motion";

const views = [
  { open: false, label: "Vista de producto" },
  { open: true, label: "Cómo está hecha" },
];

export function HardwareBreakdown({
  shot,
  alt,
  hotspots,
}: {
  shot: string;
  alt: string;
  hotspots: Hotspot[];
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(hotspots[0]?.id ?? "");
  const reduce = useReducedMotion();
  const spot = hotspots.find((item) => item.id === active) ?? hotspots[0];

  return (
    <div className="mx-auto w-full max-w-md">
      <div
        className="grid grid-cols-2 gap-1 rounded-full border border-white/15 bg-white/[0.05] p-1"
        role="group"
        aria-label="Vista del dispositivo"
      >
        {views.map((view) => {
          const selected = view.open === open;
          return (
            <button
              key={view.label}
              type="button"
              aria-pressed={selected}
              onClick={() => setOpen(view.open)}
              className={`relative min-h-12 rounded-full px-3 text-sm transition-colors duration-200 ${
                selected ? "text-black" : "text-mute hover:text-ink"
              }`}
            >
              {selected ? (
                <motion.span
                  layoutId={`${id}-view`}
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-full bg-white"
                />
              ) : null}
              <span className="relative">{view.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-16 h-40 w-40 -translate-x-1/2 rounded-full blur-3xl"
          style={{ background: "var(--glow)" }}
        />
        <motion.div
          className="chassis relative z-10 mx-auto w-[min(220px,62vw)] overflow-hidden rounded-[1.7rem] border border-white/25 p-[5px]"
          style={{ background: "var(--chassis)", boxShadow: "0 0 28px var(--glow)" }}
          animate={{ y: open ? -4 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          <img
            src={shot}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="aspect-[9/16] w-full rounded-[1.35rem] object-cover object-top"
            draggable={false}
          />
          {/* La captura se atenúa para que los puntos destaquen. */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[5px] rounded-[1.35rem] bg-black"
            initial={false}
            animate={{ opacity: open ? 0.38 : 0 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
          />
          {open
            ? hotspots.map((item, index) => {
                const selected = item.id === spot?.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    aria-label={item.title}
                    onClick={() => setActive(item.id)}
                    className="absolute z-10 h-11 w-11"
                    style={{ top: item.top, left: item.left, x: "-50%", y: "-50%" }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 26, delay: 0.1 + index * 0.07 }}
                  >
                    {selected && !reduce ? (
                      <motion.span
                        className="absolute inset-0 rounded-full border-2 border-white"
                        animate={{ scale: [1, 1.7], opacity: [0.85, 0] }}
                        transition={{ duration: 1.3, repeat: Infinity, ease: "easeOut" }}
                      />
                    ) : null}
                    <motion.span
                      className="absolute left-1/2 top-1/2 rounded-full bg-white"
                      animate={{
                        width: selected ? 22 : 12,
                        height: selected ? 22 : 12,
                        x: "-50%",
                        y: "-50%",
                        opacity: selected ? 1 : 0.45,
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      style={{ boxShadow: selected ? "0 0 16px rgba(255,255,255,0.85)" : "none" }}
                    />
                    <span
                      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-semibold ${
                        selected ? "text-black" : "text-transparent"
                      }`}
                    >
                      {index + 1}
                    </span>
                  </motion.button>
                );
              })
            : null}
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {open && spot ? (
          <motion.div
            key="explainer"
            className="-mx-1.5 overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: EASE_SHEET }}
          >
            {/* El relleno deja sitio al anillo de foco dentro del recorte. */}
            <div className="grid grid-cols-2 gap-2 px-1.5 pt-4 sm:flex" role="tablist" aria-label="Partes de la app">
              {hotspots.map((item, index) => {
                const selected = item.id === spot.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(item.id)}
                    className={`relative min-h-11 whitespace-nowrap rounded-full border px-3 text-[13px] transition-colors duration-200 sm:flex-1 ${
                      selected ? "border-transparent font-semibold text-black" : "border-white/15 text-mute hover:text-ink"
                    }`}
                  >
                    {selected ? (
                      <motion.span
                        layoutId={`${id}-spot`}
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    ) : null}
                    <span className="relative">
                      {index + 1}. {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={spot.id}
                className="min-h-[4.5rem] px-1.5 pt-3 text-sm leading-relaxed text-ink sm:min-h-[3.75rem]"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {spot.detail}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
