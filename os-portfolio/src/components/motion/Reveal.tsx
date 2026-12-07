"use client";

import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";
import { DURATION, EASE_OUT, IN_VIEW } from "@/lib/motion";

const blocks = {
  div: motion.div,
  p: motion.p,
  li: motion.li,
  article: motion.article,
  span: motion.span,
} as const;

/** Entrada estándar del sitio: la pieza sube y aparece al entrar en pantalla. */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 24,
  blur = 0,
}: {
  children: ReactNode;
  as?: keyof typeof blocks;
  className?: string;
  delay?: number;
  y?: number;
  /** Desenfoque inicial en píxeles. Solo para texto corto. */
  blur?: number;
}) {
  const Tag = blocks[as] as typeof motion.div;

  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y, ...(blur ? { filter: `blur(${blur}px)` } : {}) }}
      whileInView={{
        opacity: 1,
        y: 0,
        ...(blur ? { filter: "blur(0px)", transitionEnd: { filter: "none" } } : {}),
      }}
      viewport={IN_VIEW}
      transition={{ duration: DURATION.slow, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}

const headings = {
  h2: motion.h2,
  h3: motion.h3,
} as const;

const word = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: "0em",
    filter: "blur(0px)",
    transition: { duration: DURATION.slow, ease: EASE_OUT },
    transitionEnd: { filter: "none" },
  },
};

/**
 * Titular que entra palabra por palabra.
 * El lector de pantalla recibe la frase completa una sola vez.
 */
export function RevealText({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.05,
}: {
  text: string;
  as?: keyof typeof headings;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const Tag = headings[as] as typeof motion.h2;
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="show"
      viewport={IN_VIEW}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((item, index) => (
        <Fragment key={`${item}-${index}`}>
          <motion.span aria-hidden="true" data-reveal="" className="inline-block" variants={word}>
            {item}
          </motion.span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
