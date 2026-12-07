"use client";

import { AnimatePresence, motion } from "framer-motion";
import { EASE_OUT } from "@/lib/motion";

type DeviceMockupProps = {
  src: string;
  alt: string;
  deviceType: "macbook" | "iphone";
  /** Si se pasa, la pantalla se puede tocar para abrir la captura en grande. */
  onExpand?: () => void;
};

/**
 * Pantalla del dispositivo. Al cambiar de captura, la nueva aparece encima
 * y la anterior se queda debajo hasta que termina el fundido: no se ve el fondo.
 */
function Screen({ src, alt, className, onExpand }: { src: string; alt: string; className: string; onExpand?: () => void }) {
  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      <AnimatePresence initial={false}>
        <motion.img
          key={src}
          src={src}
          alt={alt}
          draggable={false}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-contain"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.2, delay: 0.5 } }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        />
      </AnimatePresence>
      {onExpand ? (
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Ampliar captura: ${alt}`}
          className="group absolute inset-0 z-20 cursor-zoom-in rounded-[inherit] focus-visible:outline-offset-[-4px]"
        >
          <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 [@media(hover:none)]:opacity-100">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8.5 2h3.5v3.5M5.5 12H2V8.5M12 2 8 6M2 12l4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      ) : null}
    </div>
  );
}

export function DeviceMockup({ src, alt, deviceType, onExpand }: DeviceMockupProps) {
  if (deviceType === "iphone") {
    return (
      <div className="relative mx-auto w-full max-w-[280px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-8 -z-10 h-[78%] rounded-full blur-3xl"
          style={{ background: "rgba(90, 120, 190, 0.22)" }}
        />
        <div className="relative rounded-[44px] bg-[#1c1c1e] p-[11px] shadow-[0_28px_70px_rgba(0,0,0,0.5),inset_0_0_0_1px_rgba(255,255,255,0.14)]">
          <div className="pointer-events-none absolute inset-[6px] rounded-[40px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
          <div className="relative overflow-hidden rounded-[34px] bg-black">
            <div className="pointer-events-none absolute left-1/2 top-[10px] z-30 h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
            <Screen src={src} alt={alt} className="aspect-[470/1024] w-full" onExpand={onExpand} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto w-full max-w-4xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-6 -z-10 h-[70%] rounded-full blur-3xl"
        style={{ background: "rgba(90, 120, 190, 0.2)" }}
      />
      <div className="relative rounded-t-2xl bg-[#1c1c1e] px-[10px] pb-[10px] pt-[14px] shadow-[0_24px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div className="absolute left-1/2 top-[5px] z-10 h-[7px] w-16 -translate-x-1/2 rounded-full bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]" />
        <Screen src={src} alt={alt} className="aspect-[1024/665] w-full rounded-[10px]" onExpand={onExpand} />
      </div>
      <div className="relative h-[14px] rounded-b-xl bg-gradient-to-b from-[#3a3a3c] via-[#2c2c2e] to-[#1a1a1c] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
        <div className="absolute left-1/2 top-0 h-[6px] w-[18%] -translate-x-1/2 rounded-b-md bg-[#0c0c0e]" />
      </div>
      <div
        aria-hidden="true"
        className="mx-auto mt-px h-[7px] w-[46%] rounded-b-xl bg-[#2a2a2c]"
        style={{ boxShadow: "0 18px 36px rgba(0, 0, 0, 0.45)" }}
      />
    </div>
  );
}
