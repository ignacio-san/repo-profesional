"use client";

import { motion } from "framer-motion";
import { SpotlightCard } from "@/components/apple/SpotlightCard";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { skills } from "@/data/portfolioData";
import { DURATION, EASE_OUT, IN_VIEW } from "@/lib/motion";

/** Las etiquetas de cada tarjeta entran en cascada corta, después de la tarjeta. */
const chips = { hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } } };

const chip = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.base, ease: EASE_OUT } },
};

export function BentoGrid() {
  return (
    <section id="oficio" className="scroll-mt-16 border-t border-white/[0.06] px-6 py-28 md:py-36">
      <div className="mx-auto max-w-5xl">
        <Reveal as="p" blur={6} className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
          Habilidades
        </Reveal>
        <RevealText
          text="Tecnología con un propósito claro."
          className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl"
        />
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {skills.map((group, index) => (
            <Reveal
              key={group.id}
              delay={(index % 2) * 0.08}
              className={group.span === 2 ? "md:col-span-2" : "md:col-span-1"}
            >
              <SpotlightCard className="glass h-full rounded-3xl p-7 md:p-8">
                <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{group.detail}</p>
                <motion.ul
                  className="mt-5 flex flex-wrap gap-2"
                  variants={chips}
                  initial="hidden"
                  whileInView="show"
                  viewport={IN_VIEW}
                >
                  {group.items.map((item) => (
                    <motion.li
                      key={item}
                      data-reveal=""
                      variants={chip}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-ink"
                    >
                      {item}
                    </motion.li>
                  ))}
                </motion.ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
