"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Fragment, useRef } from "react";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  return (
    <motion.span data-reveal="" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/**
 * Frase que se ilumina palabra por palabra conforme avanza el scroll.
 * Solo cambia la opacidad: no hay desplazamiento que marear.
 */
export function ScrollHighlight({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "start 0.4"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((item, index) => {
        const start = index / words.length;
        const end = Math.min(1, (index + 2) / words.length);
        return (
          <Fragment key={`${item}-${index}`}>
            <Word progress={scrollYProgress} range={[start, end]}>
              {item}
            </Word>
            {index < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
