"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { personal } from "@/data/portfolioData";
import { copyText } from "@/lib/clipboard";
import { DURATION } from "@/lib/motion";

const links = [
  { href: `mailto:${personal.email}`, label: "Correo" },
  { href: personal.whatsappUrl, label: "WhatsApp" },
  { href: personal.githubUrl, label: "GitHub" },
  { href: personal.linkedinUrl, label: "LinkedIn" },
  { href: personal.phoneHref, label: personal.phone },
].filter((item) => item.href);

const pill =
  "group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm text-ink transition-colors duration-200 hover:border-white/30 hover:bg-white/[0.06]";

/**
 * Hora actual en León. Se calcula solo en el navegador: al generar el sitio
 * no se sabe a qué hora lo abrirá cada visitante.
 */
function useLeonTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const clock = new Intl.DateTimeFormat("es-MX", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "America/Mexico_City",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  return time;
}

type CopyStatus = "idle" | "copied" | "failed";

const copyLabel: Record<CopyStatus, string> = {
  idle: "Copiar",
  copied: "Copiado",
  failed: "No se pudo copiar",
};

const copyNotice: Record<CopyStatus, string> = {
  idle: "",
  copied: "Correo copiado al portapapeles.",
  failed: "No se pudo copiar el correo.",
};

/** El correo a la vista: un toque lo copia y el botón lo confirma. */
function CopyEmail() {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function onCopy() {
    const copied = await copyText(personal.email);
    setStatus(copied ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2400);
  }

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`Copiar el correo ${personal.email}`}
        className="inline-flex min-h-12 max-w-full items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] py-1.5 pl-5 pr-1.5 transition-[border-color,background-color,transform] duration-200 hover:border-white/30 hover:bg-white/[0.06] active:scale-[0.98]"
      >
        <span className="truncate text-[15px] text-ink sm:text-base">{personal.email}</span>
        <span
          className={`inline-flex h-9 min-w-[6.5rem] shrink-0 items-center justify-center rounded-full px-3 text-[13px] font-medium transition-colors duration-200 ${
            status === "copied" ? "bg-[#30d158]/15 text-[#30d158]" : "bg-white/10 text-ink"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              className="inline-flex items-center gap-1.5"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: DURATION.quick }}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4">
                {status === "copied" ? (
                  <path d="m2.8 7.4 2.7 2.7 5.7-6" strokeLinecap="round" strokeLinejoin="round" />
                ) : (
                  <>
                    <rect x="4.6" y="4.6" width="7" height="7" rx="1.6" />
                    <path d="M9.4 2.4H4a1.6 1.6 0 0 0-1.6 1.6v5.4" strokeLinecap="round" />
                  </>
                )}
              </svg>
              {copyLabel[status]}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>
      <span className="sr-only" role="status">
        {copyNotice[status]}
      </span>
    </>
  );
}

function ExternalArrow() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="text-mute transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
    >
      <path d="M3 8 8 3M4 3h4v4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Footer({ updated }: { updated: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const time = useLeonTime();

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Club León — ${name || "Portafolio"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name || "Sin nombre"}`);
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  }

  return (
    <footer id="contacto" className="scroll-mt-16 border-t border-white/10 px-4 pb-10 pt-28 md:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal y={12} className="flex justify-center">
          <p className="inline-flex min-h-9 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 text-[13px] text-mute">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="status-ping absolute inset-0 rounded-full bg-[#30d158]" />
              <span className="relative h-2 w-2 rounded-full bg-[#30d158]" />
            </span>
            <span className="text-ink">Disponible</span>
            {time ? (
              <>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="tabular-nums">{time} h en León</span>
              </>
            ) : null}
          </p>
        </Reveal>

        <RevealText
          text="Sigamos construyendo para la afición."
          className="mt-6 text-balance text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        />
        <Reveal as="p" delay={0.12} className="mx-auto mt-5 max-w-xl text-lg text-ink">
          {personal.name} · {personal.location}
        </Reveal>
        <Reveal as="p" delay={0.18} className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-mute">
          {personal.availability}
        </Reveal>

        <Reveal delay={0.24} className="mt-8 flex justify-center">
          <CopyEmail />
        </Reveal>

        <Reveal className="mx-auto mt-10 max-w-lg">
          <form onSubmit={onSubmit} className="space-y-3 text-left">
            <label className="block text-sm text-mute" htmlFor="contact-name">
              Nombre
              <input
                id="contact-name"
                name="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="name"
                className="field mt-1.5 w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-ink"
              />
            </label>
            <label className="block text-sm text-mute" htmlFor="contact-message">
              Mensaje
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="field mt-1.5 w-full resize-y rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base text-ink"
              />
            </label>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              <Magnetic>
                <button
                  type="submit"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-apple px-6 text-sm font-medium text-white transition-[background-color,transform] duration-200 hover:bg-apple-hover active:scale-[0.97]"
                >
                  Enviar por correo
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    <path d="M2.5 7h9M8 3.5 11.5 7 8 10.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </Magnetic>
              <p className="text-[13px] text-mute">Se abre tu aplicación de correo con el mensaje listo.</p>
            </div>
          </form>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {links.map((item) => {
            const external = item.href.startsWith("http");
            return (
              <a
                key={item.label}
                href={item.href}
                className={pill}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              >
                {item.label}
                {external ? (
                  <>
                    <ExternalArrow />
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </>
                ) : null}
              </a>
            );
          })}
          <a
            href={personal.cvUrl}
            download="Ignacio_Sanchez_CV.pdf"
            className="inline-flex min-h-10 items-center rounded-full bg-apple px-4 text-sm font-medium text-white transition-[background-color,transform] duration-200 hover:bg-apple-hover active:scale-[0.97]"
          >
            Descargar CV
          </a>
        </Reveal>
      </div>

      {/* Última línea de la página: sin animación de entrada, siempre a la vista. */}
      <div className="mx-auto mt-20 flex max-w-5xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-[13px] text-mute sm:flex-row sm:text-left">
        <p>
          {personal.name} · Actualizado en {updated}
        </p>
        <a href="#inicio" className="group inline-flex min-h-9 items-center gap-1.5 transition-colors duration-200 hover:text-ink">
          Volver arriba
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="transition-transform duration-200 group-hover:-translate-y-0.5"
          >
            <path d="M6 10V2.5M2.5 6 6 2.5 9.5 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
