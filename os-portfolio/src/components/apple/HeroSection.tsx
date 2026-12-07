"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import { PhoneFrame } from "@/components/apple/PhoneFrame";
import { Magnetic } from "@/components/motion/Magnetic";
import { personal, role, visibleProjects } from "@/data/portfolioData";

/** Pantallas del abanico: avisos a la izquierda y la tabla a la derecha. */
const SIDE_LEFT = "/media/club/notificaciones.jpg";
const SIDE_RIGHT = "/media/club/clasificacion.jpg";

const tiltSpring = { stiffness: 120, damping: 20, mass: 0.6 };

/** Retraso de entrada de cada pieza de la portada. */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const fan = (x: string, rotation: string, ms: number) =>
  ({ "--fx": x, "--fy": "7%", "--fr": rotation, "--fs": "0.86", "--d": `${ms}ms` }) as CSSProperties;

export function HeroSection() {
  const reduce = useReducedMotion();
  const star = visibleProjects[0];
  const sectionRef = useRef<HTMLElement>(null);
  // Con "reducir movimiento" todos los recorridos valen cero.
  const travel = reduce ? 0 : 1;

  // Scroll: el texto se despide y los teléfonos se quedan un poco atrás.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60 * travel]);
  const textOpacity = useTransform(scrollYProgress, [0.12, 0.55], [1, reduce ? 1 : 0]);
  const fanY = useTransform(scrollYProgress, [0, 1], [0, 80 * travel]);
  const fanScale = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.06 * travel]);
  const spreadRight = useTransform(scrollYProgress, [0, 1], [0, 44 * travel]);
  const spreadLeft = useTransform(scrollYProgress, [0, 1], [0, -44 * travel]);

  // Cursor: el abanico se inclina unos grados hacia el ratón.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), tiltSpring);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), tiltSpring);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    pointerX.set(event.clientX / window.innerWidth - 0.5);
    pointerY.set(event.clientY / window.innerHeight - 0.5);
  }

  function onPointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative overflow-x-clip px-6 pb-20 pt-28 md:pb-28 md:pt-36"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        className="mx-auto flex max-w-5xl flex-col items-center text-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        <p className="hero-in text-[13px] font-medium uppercase tracking-[0.18em] text-mute" style={delay(0)}>
          {personal.name}
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          <span className="hero-in block text-ink" style={delay(90)}>
            {role.title}
          </span>
          <span
            className="hero-in block bg-gradient-to-r from-blue-300 via-indigo-100 to-white bg-clip-text pb-2 text-transparent"
            style={delay(200)}
          >
            {role.focus}
          </span>
        </h1>
        <p className="hero-in mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-mute md:text-xl" style={delay(330)}>
          App oficial del Club León para iOS y Android, notificaciones en tiempo real y experiencia del aficionado: el
          canal digital que conecta al club con su afición.
        </p>
        <div className="hero-in mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(450)}>
          <Magnetic>
            <a
              href="#rol"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-apple px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-apple-hover active:scale-[0.97]"
            >
              Ver el rol
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              >
                <path d="M7 2.5v9M3.2 7.8 7 11.5l3.8-3.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={personal.cvUrl}
              download="Ignacio_Sanchez_CV.pdf"
              className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-5 text-sm text-ink transition-[background-color,border-color,transform] duration-150 hover:border-white/40 hover:bg-white/[0.06] active:scale-[0.97]"
            >
              Descargar CV
            </a>
          </Magnetic>
        </div>
      </motion.div>

      <motion.div className="relative mx-auto mt-14 w-fit md:mt-16" style={{ y: fanY, scale: fanScale }}>
        <div
          aria-hidden="true"
          className="glow-breathe pointer-events-none absolute left-1/2 top-[6%] -z-10 h-[80%] w-[270%] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, rgba(70, 120, 220, 0.3), rgba(47, 179, 127, 0.1) 55%, transparent 75%)",
          }}
        />
        <motion.div
          className="relative [--pw:clamp(150px,40vw,236px)]"
          style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 1400 }}
        >
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: spreadLeft }}>
            <div className="fan-side brightness-[0.72]" style={fan("-70%", "-8deg", 700)}>
              <PhoneFrame src={SIDE_LEFT} alt="" priority />
            </div>
          </motion.div>
          <motion.div aria-hidden="true" className="absolute inset-0" style={{ x: spreadRight }}>
            <div className="fan-side brightness-[0.72]" style={fan("70%", "8deg", 780)}>
              <PhoneFrame src={SIDE_RIGHT} alt="" priority />
            </div>
          </motion.div>
          <div className="hero-rise relative" style={delay(560)}>
            <PhoneFrame src={star.mockupUrl} alt={star.name} priority />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
