"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { personal, visibleProjects } from "@/data/portfolioData";

/** Íconos por proyecto, en el trazo fino de los símbolos de Apple. */
const icons: Record<string, ReactNode> = {
  "club-leon": (
    <>
      <rect x="4.75" y="1.75" width="6.5" height="12.5" rx="1.9" />
      <path d="M7.1 3.7h1.8" strokeLinecap="round" />
    </>
  ),
  tienda: (
    <>
      <path d="M3.4 5.6h9.2l-.75 8.15H4.15z" strokeLinejoin="round" />
      <path d="M5.9 5.6V4.7a2.1 2.1 0 0 1 4.2 0v.9" strokeLinecap="round" />
    </>
  ),
  concesiones: (
    <>
      <path d="M4.6 2v3.3a1.4 1.4 0 0 0 2.8 0V2M6 6.7V14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.4 14V2.2c-1.3.5-2.2 1.9-2.2 3.6v3.3h2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

const fallbackIcon = <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" />;

/** El primer proyecto vive en #trabajo; los demás usan su propio id. */
const items = visibleProjects.map((project, index) => ({
  id: project.id,
  anchor: index === 0 ? "trabajo" : project.id,
  label: project.shortName,
}));

/** Línea de lectura: el proyecto que la cruza es el activo. */
const READ_LINE = 0.45;

export function CommandBar() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const progress = useMotionValue(0);
  const smoothProgress = useSpring(progress, { stiffness: 220, damping: 32, mass: 0.4 });

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * READ_LINE;
      let current: string | null = null;

      for (const item of items) {
        const section = document.getElementById(item.anchor);
        if (!section) continue;
        const box = section.getBoundingClientRect();
        if (box.top <= line && box.bottom > line) {
          current = item.anchor;
          progress.set(Math.min(1, Math.max(0, (line - box.top) / box.height)));
          break;
        }
      }

      setActive(current);
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [progress]);

  const pillTransition = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 420, damping: 36 };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.nav
          key="command-bar"
          aria-label="Proyectos"
          className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 print:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
          transition={reduce ? { duration: 0.15 } : { type: "spring", stiffness: 340, damping: 30 }}
        >
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#1d1d20]/80 p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150">
            <ul className="flex items-center">
              {items.map((item) => {
                const selected = active === item.anchor;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.anchor}`}
                      aria-current={selected ? "location" : undefined}
                      className={`relative flex h-10 items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors duration-200 sm:px-4 ${
                        selected ? "text-white" : "text-[#a1a1a6] hover:text-white"
                      }`}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="command-bar-pill"
                          transition={pillTransition}
                          className="absolute inset-0 rounded-full bg-white/[0.13] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        >
                          <span className="absolute inset-x-4 bottom-[5px] h-[2px] overflow-hidden rounded-full bg-white/15">
                            <motion.span
                              className="block h-full origin-left rounded-full bg-white"
                              style={{ scaleX: smoothProgress }}
                            />
                          </span>
                        </motion.span>
                      ) : null}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        className="relative hidden sm:block"
                      >
                        {icons[item.id] ?? fallbackIcon}
                      </svg>
                      <span className="relative whitespace-nowrap">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <span aria-hidden="true" className="mx-1 h-6 w-px bg-white/[0.12]" />

            <motion.a
              href={personal.cvUrl}
              download="Ignacio_Sanchez_CV.pdf"
              aria-label="Descargar CV"
              className="flex h-10 items-center gap-2 rounded-full bg-apple px-3 text-[13px] font-medium text-white shadow-[0_6px_18px_rgba(0,113,227,0.35)] transition-colors hover:bg-apple-hover sm:px-4"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
            >
              <DownloadIcon />
              <span className="hidden sm:inline">Descargar CV</span>
            </motion.a>
          </div>
        </motion.nav>
      ) : null}
    </AnimatePresence>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M8 2.5v7" strokeLinecap="round" />
      <path d="M5.2 7.2 8 10l2.8-2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 13h9" strokeLinecap="round" />
    </svg>
  );
}
