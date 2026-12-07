"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { QuickSearch } from "@/components/apple/QuickSearch";
import { personal, visibleProjects } from "@/data/portfolioData";
import { EASE_OUT, EASE_SHEET, SPRING_SNAPPY } from "@/lib/motion";

type NavLink = { href: string; label: string; sections: string[] };

const otherProjects = visibleProjects.slice(1).map((project) => project.id);

/** Cada enlace sabe qué secciones lo encienden mientras se recorre la página. */
const links: NavLink[] = [
  { href: "#rol", label: "El rol", sections: ["rol"] },
  { href: "#trabajo", label: "La app", sections: ["trabajo"] },
  { href: "#impacto", label: "Impacto", sections: ["impacto"] },
  ...(otherProjects.length > 0
    ? [{ href: "#full-stack", label: "Full-stack", sections: ["full-stack", ...otherProjects] }]
    : []),
  { href: "#oficio", label: "Habilidades", sections: ["oficio"] },
  { href: "#contacto", label: "Contacto", sections: ["contacto"] },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 34, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 8));

  // Sección activa: la que cruza una línea imaginaria al 45% de la pantalla.
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = links.find((link) => link.sections.some((id) => visible.has(id)));
        setActive(current?.href ?? null);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const link of links) {
      for (const id of link.sections) {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      }
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 print:hidden">
      {/* El vidrio aparece al dejar la portada: arriba, la barra es transparente. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 border-b border-white/10 bg-black/70 backdrop-blur-xl transition-opacity duration-300 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <a
          href="#inicio"
          className="text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-70"
          aria-label={personal.name}
        >
          IS
        </a>
        <nav className="hidden items-center md:flex" aria-label="Secciones">
          {links.map((link) => {
            const selected = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={selected ? "location" : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[13px] transition-colors duration-200 ${
                  selected ? "text-ink" : "text-mute hover:text-ink"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="nav-pill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full bg-white/[0.1]"
                  />
                ) : null}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>
        <div className="flex items-center gap-1.5 md:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Buscar en el sitio"
            aria-keyshortcuts="Meta+K Control+K"
            title="Buscar (⌘K)"
            className="grid h-9 w-9 place-items-center rounded-full text-mute transition-colors hover:bg-white/10 hover:text-ink"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="7" cy="7" r="4.6" />
              <path d="m10.6 10.6 3 3" strokeLinecap="round" />
            </svg>
          </button>
          <a
            href={personal.cvUrl}
            download="Ignacio_Sanchez_CV.pdf"
            className="rounded-full bg-apple px-4 py-2 text-[13px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-apple-hover active:scale-[0.97] md:px-5"
          >
            Descargar CV
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-ink md:hidden"
            aria-expanded={open}
            aria-controls="nav-panel"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true" className="relative block h-3 w-4">
              <motion.span
                className="absolute left-0 h-[1.5px] w-4 rounded-full bg-current"
                initial={false}
                animate={open ? { top: 5, rotate: 45 } : { top: 1, rotate: 0 }}
                transition={{ duration: 0.28, ease: EASE_SHEET }}
              />
              <motion.span
                className="absolute left-0 h-[1.5px] w-4 rounded-full bg-current"
                initial={false}
                animate={open ? { top: 5, rotate: -45 } : { top: 9, rotate: 0 }}
                transition={{ duration: 0.28, ease: EASE_SHEET }}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            key="nav-panel"
            id="nav-panel"
            aria-label="Secciones"
            className="overflow-hidden md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_SHEET }}
          >
            <ul className="flex flex-col gap-1 px-4 pb-4 pt-1">
              {links.map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_OUT, delay: 0.06 + index * 0.04 }}
                >
                  <a
                    href={link.href}
                    aria-current={active === link.href ? "location" : undefined}
                    className={`block rounded-2xl px-3 py-3 text-base ${
                      active === link.href ? "bg-white/[0.08] text-ink" : "text-ink"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Avance de lectura de toda la página. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-[#2997ff] via-[#7ab8ff] to-white/80"
        style={{ scaleX: progress }}
      />

      <QuickSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  );
}
