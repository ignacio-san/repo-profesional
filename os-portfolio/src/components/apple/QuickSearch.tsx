"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { personal, visibleProjects } from "@/data/portfolioData";
import { useScrollLock } from "@/hooks/useScrollLock";
import { copyText } from "@/lib/clipboard";
import { EASE_SHEET } from "@/lib/motion";

type IconName = "section" | "project" | "download" | "copy" | "external";

type Command = {
  id: string;
  group: "Secciones" | "Proyectos" | "Acciones";
  label: string;
  hint?: string;
  keywords?: string;
  icon: IconName;
  run: () => void;
};

const groups: Command["group"][] = ["Secciones", "Proyectos", "Acciones"];

const icons: Record<IconName, ReactNode> = {
  section: <path d="M3 4.5h10M3 8h10M3 11.5h6" strokeLinecap="round" />,
  project: (
    <>
      <rect x="2.5" y="3" width="11" height="10" rx="2.2" />
      <path d="M2.5 6.2h11" />
    </>
  ),
  download: (
    <>
      <path d="M8 2.5v7M5.2 7.2 8 10l2.8-2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.5 13h9" strokeLinecap="round" />
    </>
  ),
  copy: (
    <>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.8" />
      <path d="M10.5 3.5v-.2a.8.8 0 0 0-.8-.8H3.3a.8.8 0 0 0-.8.8v6.4a.8.8 0 0 0 .8.8h.2" strokeLinecap="round" />
    </>
  ),
  external: <path d="M6 3.5h6.5V10M12.5 3.5 4 12" strokeLinecap="round" strokeLinejoin="round" />,
};

/** Compara sin acentos ni mayúsculas: "tecnologia" encuentra "Tecnología". */
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function goTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ block: "start" });
  window.history.replaceState(null, "", `#${id}`);
}

function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function downloadCv() {
  const link = document.createElement("a");
  link.href = personal.cvUrl;
  link.download = "Ignacio_Sanchez_CV.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

/**
 * Búsqueda rápida del sitio: secciones, proyectos y acciones.
 * Se abre con el botón de la barra superior, con ⌘K / Ctrl+K o con "/".
 */
export function QuickSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState("");

  useScrollLock(open);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  const commands = useMemo<Command[]>(() => {
    const section = (id: string, label: string, keywords: string): Command => ({
      id: `section-${id}`,
      group: "Secciones",
      label,
      keywords,
      icon: "section",
      run: () => {
        close();
        goTo(id);
      },
    });

    const projects = visibleProjects.map<Command>((project, index) => {
      const anchor = index === 0 ? "trabajo" : project.id;
      return {
        id: `project-${project.id}`,
        group: "Proyectos",
        label: project.name,
        hint: project.category,
        keywords: `${project.shortName} ${project.techStack.join(" ")}`,
        icon: "project",
        run: () => {
          close();
          goTo(anchor);
        },
      };
    });

    const live = visibleProjects
      .filter((project) => project.demoUrl)
      .map<Command>((project) => ({
        id: `live-${project.id}`,
        group: "Acciones",
        label: project.demoLabel,
        hint: project.shortName,
        keywords: `${project.name} demo en vivo`,
        icon: "external",
        run: () => {
          close();
          openExternal(project.demoUrl);
        },
      }));

    const external = (id: string, label: string, url: string, keywords = ""): Command => ({
      id,
      group: "Acciones",
      label,
      keywords,
      icon: "external",
      run: () => {
        close();
        openExternal(url);
      },
    });

    return [
      section("inicio", "Inicio", "portada arriba"),
      section("rol", "El rol", "alcance responsabilidades full-stack lead"),
      section("impacto", "Impacto para el club", "canal datos patrocinadores"),
      section("oficio", "Habilidades", "tecnologias stack certificaciones formacion"),
      section("contacto", "Contacto", "correo whatsapp telefono mensaje"),
      ...projects,
      {
        id: "cv",
        group: "Acciones",
        label: "Descargar CV",
        hint: "PDF",
        keywords: "curriculum resume",
        icon: "download",
        run: () => {
          close();
          downloadCv();
        },
      },
      {
        id: "copy-email",
        group: "Acciones",
        label: "Copiar correo",
        hint: personal.email,
        keywords: "email mail contacto",
        icon: "copy",
        run: () => {
          void copyText(personal.email).then((copied) => {
            if (!copied) {
              close();
              window.location.href = `mailto:${personal.email}`;
              return;
            }
            setNotice("Correo copiado");
            window.setTimeout(close, 900);
          });
        },
      },
      external("whatsapp", "Escribir por WhatsApp", personal.whatsappUrl, "mensaje telefono chat"),
      external("linkedin", "LinkedIn", personal.linkedinUrl, "perfil profesional"),
      external("github", "GitHub", personal.githubUrl, "codigo repositorios"),
      ...live,
    ];
  }, [close]);

  const results = useMemo(() => {
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return commands;
    return commands.filter((command) => {
      const haystack = normalize(`${command.label} ${command.hint ?? ""} ${command.keywords ?? ""} ${command.group}`);
      return tokens.every((token) => haystack.includes(token));
    });
  }, [commands, query]);

  // Atajos globales: ⌘K o Ctrl+K alternan; "/" abre si no se está escribiendo.
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const target = event.target;
      const typing =
        target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  // Al abrir: campo limpio y con foco. Al cerrar: el foco vuelve a donde estaba.
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setQuery("");
      setActive(0);
      setNotice("");
      inputRef.current?.focus();
      return;
    }
    returnFocus.current?.focus({ preventScroll: true });
    returnFocus.current = null;
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const count = results.length;
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      // El foco se queda en el campo mientras el diálogo está abierto.
      event.preventDefault();
    } else if (event.key === "ArrowDown" && count > 0) {
      event.preventDefault();
      setActive((index) => (index + 1) % count);
    } else if (event.key === "ArrowUp" && count > 0) {
      event.preventDefault();
      setActive((index) => (index - 1 + count) % count);
    } else if (event.key === "Home" && count > 0) {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End" && count > 0) {
      event.preventDefault();
      setActive(count - 1);
    } else if (event.key === "Enter" && count > 0) {
      event.preventDefault();
      results[active]?.run();
    }
  }

  if (!mounted) return null;

  const activeId = results[active] ? `${listId}-${results[active].id}` : undefined;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="quick-search"
          className="fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[11dvh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-black/55 backdrop-blur-md" onClick={close} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Búsqueda rápida"
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/[0.12] bg-[#1d1d20]/90 shadow-[0_30px_90px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl"
            initial={{ y: -14, scale: 0.98 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: -8, scale: 0.985 }}
            transition={{ duration: 0.28, ease: EASE_SHEET }}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="shrink-0 text-mute"
              >
                <circle cx="8" cy="8" r="5.2" />
                <path d="m12 12 3.5 3.5" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={activeId}
                aria-autocomplete="list"
                aria-label="Buscar en el sitio"
                placeholder="Buscar secciones, proyectos o acciones"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                className="h-14 w-full min-w-0 bg-transparent text-[17px] text-ink placeholder:text-mute focus-visible:outline-none"
              />
              <button
                type="button"
                onClick={close}
                tabIndex={-1}
                aria-label="Cerrar búsqueda"
                className="shrink-0 rounded-md border border-white/15 px-1.5 py-0.5 text-[11px] text-mute transition-colors hover:text-ink"
              >
                esc
              </button>
            </div>

            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label="Resultados"
              className="max-h-[min(52dvh,420px)] overflow-y-auto overscroll-contain p-2"
            >
              {results.length === 0 ? (
                <li role="presentation" className="px-3 py-8 text-center text-sm text-mute">
                  Sin resultados para «{query}».
                </li>
              ) : (
                groups.map((group) => {
                  const items = results.filter((command) => command.group === group);
                  if (items.length === 0) return null;
                  return (
                    <li key={group} role="presentation">
                      <p className="px-3 pb-1.5 pt-3 text-[11px] font-medium uppercase tracking-[0.14em] text-mute">
                        {group}
                      </p>
                      <ul role="group" aria-label={group}>
                        {items.map((command) => {
                          const index = results.indexOf(command);
                          const selected = index === active;
                          return (
                            <li
                              key={command.id}
                              id={`${listId}-${command.id}`}
                              role="option"
                              aria-selected={selected}
                              onPointerMove={() => setActive(index)}
                              onClick={command.run}
                              className={`flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-[15px] ${
                                selected ? "bg-white/[0.1] text-ink" : "text-white/80"
                              }`}
                            >
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-white/10 ${
                                  selected ? "bg-white/[0.12] text-ink" : "bg-white/[0.04] text-mute"
                                }`}
                              >
                                <svg
                                  width="16"
                                  height="16"
                                  viewBox="0 0 16 16"
                                  aria-hidden="true"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.4"
                                >
                                  {icons[command.icon]}
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate">{command.label}</span>
                              {command.hint ? (
                                <span className="hidden max-w-[45%] shrink-0 truncate text-[13px] text-mute sm:block">
                                  {command.hint}
                                </span>
                              ) : null}
                            </li>
                          );
                        })}
                      </ul>
                    </li>
                  );
                })
              )}
            </ul>

            {/* En celular no hay teclado físico: la franja solo aparece para confirmar una acción. */}
            <div
              className={`items-center justify-between gap-4 border-t border-white/10 px-5 py-2.5 text-[12px] text-mute ${
                notice ? "flex" : "hidden sm:flex"
              }`}
            >
              <span aria-live="polite" className={notice ? "text-[#30d158]" : ""}>
                {notice || "Atajo: ⌘K o Ctrl + K"}
              </span>
              <span aria-hidden="true" className="hidden sm:block">
                ↑ ↓ para moverse · ↵ para abrir
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
