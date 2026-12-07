"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SpotlightCard } from "@/components/apple/SpotlightCard";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { role, type ImpactItem } from "@/data/portfolioData";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

const APP_ICON = "/media/club/icono-app.png";
const SPONSOR_BANNER = "/media/club/banner-patrocinio.jpg";

/**
 * Cada miniatura cuenta su historia una sola vez, cuando la tarjeta ya está en pantalla.
 * `live` enciende la escena y `wait` la retrasa para que las tres no arranquen a la vez.
 */
type VisualProps = { live: boolean; wait: number };

const state = (live: boolean) => (live ? "show" : "hidden");

/* ------------------------------------------------------------------ */
/* 01 · Canal propio: avisos push como se ven en el teléfono           */
/* ------------------------------------------------------------------ */

const notifications = [
  { app: "Club León", time: "ahora", text: "Próximo partido: Puebla vs León, hoy a las 19:00 h." },
  { app: "Fiera Racha", time: "1 h", text: "Reclama hoy para encender tu Fiera Racha." },
  { app: "Tienda Club León", time: "3 h", text: "Oferta especial: playera local 2026 con descuento por tiempo limitado." },
];

/** Los avisos llegan en orden: primero el más antiguo y, al final, el de «ahora» arriba. */
const notice = {
  hidden: { opacity: 0, y: -18, scale: 0.94 },
  show: ({ index, wait }: { index: number; wait: number }) => ({
    opacity: 1 - index * 0.08,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASE_OUT,
      delay: wait + 0.1 + (notifications.length - 1 - index) * 0.24,
    },
  }),
};

function ChannelVisual({ live, wait }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-5"
      style={{
        background:
          "radial-gradient(120% 85% at 15% 0%, rgba(47, 179, 127, 0.45), transparent 60%), radial-gradient(90% 70% at 100% 100%, rgba(212, 175, 55, 0.18), transparent 60%), linear-gradient(180deg, #0c2a20, #0b1512)",
      }}
    >
      <div className="flex w-full max-w-[340px] flex-col gap-2">
        {notifications.map((item, index) => (
          <motion.div
            key={item.app}
            data-reveal=""
            className="flex items-start gap-2.5 rounded-[18px] bg-white/[0.88] px-3 py-2.5 text-black shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            variants={notice}
            custom={{ index, wait }}
            initial="hidden"
            animate={state(live)}
          >
            <img
              src={APP_ICON}
              alt=""
              draggable={false}
              loading="lazy"
              decoding="async"
              className="mt-0.5 h-8 w-8 shrink-0 rounded-[9px]"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-[12px] font-semibold">{item.app}</span>
                <span className="shrink-0 text-[11px] text-black/45">{item.time}</span>
              </div>
              <p className="line-clamp-2 text-[12px] leading-snug text-black/75">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 02 · Datos de afición: la cuenta del aficionado                     */
/* ------------------------------------------------------------------ */

const preferences = ["Avisos de partido", "Fiera Racha", "Ofertas de la tienda"];
const access = ["Boletos", "Credencial", "Beneficios"];

const TOGGLE_OFF = "rgba(255, 255, 255, 0.16)";
const TOGGLE_ON = "#2fb37f";

/** Interruptor que se enciende solo: la pista toma color y la perilla cruza. */
function Toggle({ live, delay }: { live: boolean; delay: number }) {
  const transition = { duration: 0.45, ease: EASE_OUT, delay };
  return (
    <motion.span
      aria-hidden="true"
      data-toggle=""
      className="relative inline-flex h-[22px] w-[38px] shrink-0 items-center rounded-full"
      initial={{ backgroundColor: TOGGLE_OFF }}
      animate={{ backgroundColor: live ? TOGGLE_ON : TOGGLE_OFF }}
      transition={transition}
    >
      <motion.span
        data-knob=""
        className="absolute left-[2px] h-[18px] w-[18px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.35)]"
        initial={{ x: 0 }}
        animate={{ x: live ? 16 : 0 }}
        transition={transition}
      />
    </motion.span>
  );
}

function DataVisual({ live, wait }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-5"
      style={{
        background:
          "radial-gradient(90% 70% at 50% 0%, rgba(47, 179, 127, 0.28), transparent 65%), linear-gradient(180deg, #101a17, #0d0f0f)",
      }}
    >
      <motion.div
        data-reveal=""
        className="w-full max-w-[300px] rounded-[22px] border border-white/10 bg-white/[0.06] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        initial={{ opacity: 0, y: 14 }}
        animate={live ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.7, ease: EASE_OUT, delay: wait }}
      >
        <div className="flex items-center gap-3">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2fb37f] to-[#0f5c45]">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="white" strokeWidth="1.6">
              <circle cx="10" cy="7" r="3.2" />
              <path d="M3.8 16.5c1.2-3 3.5-4.4 6.2-4.4s5 1.4 6.2 4.4" strokeLinecap="round" />
            </svg>
            {/* La palomita confirma la cuenta cuando ya se encendieron las preferencias. */}
            <motion.span
              data-reveal=""
              className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-[#30d158] ring-2 ring-[#13201b]"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={live ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: wait + 1.05 }}
            >
              <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="white" strokeWidth="1.8">
                <path d="m2.2 5.2 1.9 1.9 3.8-4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.span>
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-white">Cuenta del aficionado</p>
            <p className="truncate text-[12px] text-white/55">Progreso guardado</p>
          </div>
        </div>
        <div className="mt-3 divide-y divide-white/10 border-y border-white/10">
          {preferences.map((label, index) => (
            <div key={label} className="flex items-center justify-between py-1.5 text-[13px] text-white/85">
              {label}
              <Toggle live={live} delay={wait + 0.45 + index * 0.18} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-1.5">
          {access.map((label, index) => (
            <motion.span
              key={label}
              data-reveal=""
              className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[11px] text-white/70"
              initial={{ opacity: 0, y: 6 }}
              animate={live ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: wait + 1.15 + index * 0.07 }}
            >
              {label}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 03 · Patrocinadores: el banner real y los formatos de activación    */
/* ------------------------------------------------------------------ */

const formats = [
  {
    label: "Banner en inicio",
    icon: (
      <>
        <rect x="3" y="6" width="14" height="8" rx="2" />
        <path d="M6 10h5" strokeLinecap="round" />
      </>
    ),
  },
  {
    label: "Cupón exclusivo",
    icon: (
      <>
        <path d="M3.5 6.5h13v2.2a1.6 1.6 0 0 0 0 2.6v2.2h-13v-2.2a1.6 1.6 0 0 0 0-2.6z" strokeLinejoin="round" />
        <path d="M12 7v6" strokeDasharray="1.4 1.4" />
      </>
    ),
  },
  {
    label: "Beneficios",
    icon: <path d="m10 3.8 1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6z" strokeLinejoin="round" />,
  },
];

function SponsorVisual({ live, wait }: VisualProps) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center px-5"
      style={{
        background:
          "radial-gradient(90% 70% at 50% 0%, rgba(212, 175, 55, 0.22), transparent 65%), linear-gradient(180deg, #17140c, #0e0d0b)",
      }}
    >
      <div className="flex w-full max-w-[360px] flex-col gap-3">
        <motion.div
          data-reveal=""
          className="flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: live ? 1 : 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT, delay: wait }}
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">Pantalla de inicio</span>
          <span className="rounded-md border border-white/20 px-1.5 py-px text-[10px] text-white/60">Patrocinado</span>
        </motion.div>
        <motion.div
          data-reveal=""
          className="relative overflow-hidden rounded-xl shadow-[0_14px_40px_rgba(212,175,55,0.22)] ring-1 ring-white/15"
          initial={{ opacity: 0, y: 12, scale: 0.97 }}
          animate={live ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: wait + 0.1 }}
        >
          <img src={SPONSOR_BANNER} alt="" draggable={false} loading="lazy" decoding="async" className="block w-full" />
          {/* Un destello cruza el banner una vez: es el espacio que se le vende a la marca. */}
          <motion.span
            className="pointer-events-none absolute inset-y-0 left-0 w-2/3"
            style={{
              background: "linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, 0.38) 50%, transparent 70%)",
            }}
            initial={{ x: "-110%" }}
            animate={{ x: live ? "170%" : "-110%" }}
            transition={{ duration: 1.1, ease: EASE_IN_OUT, delay: wait + 0.75 }}
          />
        </motion.div>
        <div className="grid grid-cols-3 gap-2">
          {formats.map((format, index) => (
            <motion.div
              key={format.label}
              data-reveal=""
              className="flex flex-col items-center gap-1.5 rounded-xl bg-white/[0.06] px-2 py-2.5 text-center"
              initial={{ opacity: 0, y: 12 }}
              animate={live ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: wait + 0.45 + index * 0.09 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="#e3c56a" strokeWidth="1.4">
                {format.icon}
              </svg>
              <span className="text-[11px] leading-tight text-white/75">{format.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const visuals: Record<ImpactItem["visual"], (props: VisualProps) => React.JSX.Element> = {
  canal: ChannelVisual,
  datos: DataVisual,
  patrocinio: SponsorVisual,
};

function ImpactCard({ item, index }: { item: ImpactItem; index: number }) {
  const stage = useRef<HTMLDivElement>(null);
  const live = useInView(stage, { once: true, amount: 0.5 });
  const Visual = visuals[item.visual];

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <SpotlightCard className="glass flex h-full flex-col overflow-hidden rounded-3xl">
        <div ref={stage} className="relative h-64 overflow-hidden border-b border-white/10" aria-hidden="true">
          <Visual live={live} wait={index * 0.15} />
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[#2997ff]">0{index + 1}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-mute">{item.detail}</p>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

export function FanImpact() {
  return (
    <section id="impacto" className="scroll-mt-20 border-t border-white/[0.06] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" blur={6} className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
          Impacto para el club
        </Reveal>
        <RevealText
          text="Más que una app: un activo del club."
          className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
        />
        <ScrollHighlight
          text="La app sostiene el principal canal propio de comunicación del club, genera datos de afición y abre espacios para patrocinadores."
          className="mt-6 max-w-3xl text-xl font-medium leading-relaxed tracking-tight text-ink md:text-2xl md:leading-relaxed"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {role.impact.map((item, index) => (
            <ImpactCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
