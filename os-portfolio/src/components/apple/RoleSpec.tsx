"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { role, type RoleItem } from "@/data/portfolioData";
import { DURATION, EASE_OUT, IN_VIEW } from "@/lib/motion";

/** Lista que entra en cascada: cada elemento sube y su palomita se dibuja. */
const cascade = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };

const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_OUT } },
};

const ring = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 0.55, transition: { duration: 0.8, ease: EASE_OUT } },
};

const tick = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.5, ease: EASE_OUT, delay: 0.25 } },
};

function ItemList({ items }: { items: RoleItem[] }) {
  return (
    <motion.ul
      className="grid gap-x-10 gap-y-5 sm:grid-cols-2"
      variants={cascade}
      initial="hidden"
      whileInView="show"
      viewport={IN_VIEW}
    >
      {items.map((item) => (
        <motion.li key={item.title} data-reveal="" className="flex gap-3" variants={rise}>
          <CheckIcon />
          <span>
            <span className="block text-[17px] font-semibold tracking-tight text-ink">{item.title}</span>
            <span className="mt-1 block text-[15px] leading-relaxed text-mute">{item.detail}</span>
          </span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      className="mt-0.5 shrink-0 text-[#2997ff]"
    >
      <motion.circle data-reveal="" data-draw="" cx="10" cy="10" r="9" strokeWidth="1.4" variants={ring} />
      <motion.path
        data-reveal=""
        data-draw=""
        d="m6.2 10.2 2.5 2.5 5-5.2"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={tick}
      />
    </svg>
  );
}

/**
 * Fila de la ficha. Sus líneas divisorias se dibujan de izquierda a derecha:
 * son un fondo de 1 px, para no meter elementos ajenos dentro de la lista.
 */
const line = "linear-gradient(rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.12))";

function Row({ first, children }: { first: boolean; children: ReactNode }) {
  return (
    <motion.div
      data-rule=""
      className="grid gap-4 bg-no-repeat py-8 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 md:py-10"
      style={{
        backgroundImage: first ? `${line}, ${line}` : line,
        backgroundPosition: first ? "left top, left bottom" : "left bottom",
      }}
      initial={{ backgroundSize: first ? "0% 1px, 0% 1px" : "0% 1px" }}
      whileInView={{ backgroundSize: first ? "100% 1px, 100% 1px" : "100% 1px" }}
      viewport={IN_VIEW}
      transition={{ duration: 1.2, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

const rows: { label: string; content: ReactNode }[] = [
  {
    label: "Rol",
    content: (
      <p className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
        {role.title} <span className="text-mute">–</span> {role.focus}
      </p>
    ),
  },
  {
    label: "Alcance",
    content: <p className="max-w-2xl text-lg leading-relaxed text-ink">{role.scope}</p>,
  },
  { label: "Responsabilidades", content: <ItemList items={role.responsibilities} /> },
  {
    label: "Impacto para el club",
    content: <ItemList items={role.impact.map((item) => ({ title: item.title, detail: item.summary }))} />,
  },
];

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: IN_VIEW,
};

export function RoleSpec() {
  return (
    <section id="rol" className="scroll-mt-20 border-t border-white/[0.06] px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" blur={6} className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
          El rol
        </Reveal>
        <RevealText
          text="Del código al aficionado."
          className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
        />
        <Reveal as="p" delay={0.15} className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">
          Una sola responsabilidad que cubre la app oficial de punta a punta: desarrollo, eventos en vivo, notificaciones,
          rendimiento y publicación en tiendas.
        </Reveal>

        <motion.dl
          data-reveal=""
          className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={IN_VIEW}
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: DURATION.slow, ease: EASE_OUT, staggerChildren: 0.09, delayChildren: 0.12 },
            },
          }}
        >
          {role.stats.map((stat) => (
            <div key={stat.label} className="bg-[#111113] px-5 py-6 md:px-6 md:py-7">
              <motion.div data-reveal="" className="flex flex-col-reverse" variants={rise}>
                <dt className="mt-1 text-sm leading-snug text-mute">{stat.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">
                  <CountUp value={stat.value} />
                </dd>
              </motion.div>
            </div>
          ))}
        </motion.dl>

        <dl className="mt-16">
          {rows.map((row, index) => (
            <Row key={row.label} first={index === 0}>
              <motion.dt
                data-reveal=""
                className="text-[13px] font-medium uppercase tracking-[0.12em] text-mute md:pt-1.5"
                {...reveal}
                transition={{ duration: DURATION.slow, ease: EASE_OUT }}
              >
                {row.label}
              </motion.dt>
              {/* Las listas traen su propia cascada; el resto entra como bloque. */}
              {index < 2 ? (
                <motion.dd
                  data-reveal=""
                  className="min-w-0"
                  {...reveal}
                  transition={{ duration: DURATION.slow, ease: EASE_OUT, delay: 0.08 }}
                >
                  {row.content}
                </motion.dd>
              ) : (
                <dd className="min-w-0">{row.content}</dd>
              )}
            </Row>
          ))}
        </dl>
      </div>
    </section>
  );
}
