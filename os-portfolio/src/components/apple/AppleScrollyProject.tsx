"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FeatureTabs } from "@/components/apple/FeatureTabs";
import { HardwareBreakdown } from "@/components/apple/HardwareBreakdown";
import { Lightbox } from "@/components/apple/Lightbox";
import { ProjectMockup } from "@/components/apple/ProjectMockup";
import { SpotlightCard } from "@/components/apple/SpotlightCard";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import type { FeaturedProject } from "@/data/portfolioData";
import { describeShot } from "@/data/shotNotes";

function cardOffset(scroller: HTMLElement, card: HTMLElement) {
  const scrollerBox = scroller.getBoundingClientRect();
  const cardBox = card.getBoundingClientRect();
  return cardBox.left - scrollerBox.left + scroller.scrollLeft;
}

const CARD_GAP = 12;

const roundButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-ink transition-colors duration-200 hover:bg-white/20";

function ShotCarousel({
  shots,
  selected,
  frame,
  onSelect,
  onOpenGallery,
}: {
  shots: string[];
  selected: string;
  frame: "phone" | "wide";
  onSelect: (src: string) => void;
  onOpenGallery: () => void;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const thumb = scroller.querySelector<HTMLElement>(`[data-shot="${CSS.escape(selected)}"]`);
    if (!thumb) return;
    const start = cardOffset(scroller, thumb);
    const viewStart = scroller.scrollLeft;
    const viewEnd = viewStart + scroller.clientWidth;
    if (start >= viewStart - 1 && start + thumb.offsetWidth <= viewEnd + 1) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollTo({ left: Math.min(Math.max(0, start), max), behavior: "smooth" });
  }, [selected]);

  function scrollByCard(direction: -1 | 1) {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector<HTMLElement>("[data-shot]");
    if (!scroller || !card) return;
    const stride = card.offsetWidth + CARD_GAP;
    const index = Math.round(scroller.scrollLeft / stride) + direction;
    const max = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollTo({ left: Math.min(Math.max(0, index * stride), max), behavior: "smooth" });
  }

  return (
    <div className="min-w-0">
      <div
        ref={scrollerRef}
        className="flex gap-3 overflow-x-auto overscroll-x-contain snap-x snap-mandatory px-1 pb-1 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="listbox"
        aria-label="Capturas"
      >
        {shots.map((src) => {
          const active = src === selected;
          const note = describeShot(src);
          return (
            <button
              key={src}
              type="button"
              role="option"
              data-shot={src}
              aria-selected={active}
              aria-label={note.title}
              onClick={() => onSelect(src)}
              className={`group snap-start shrink-0 text-left ${frame === "phone" ? "w-[132px]" : "w-[240px]"}`}
            >
              <span className="flex h-[220px] w-full items-center justify-center">
                <img
                  src={src}
                  alt=""
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className={`max-h-full max-w-full rounded-xl object-contain ring-1 transition duration-300 group-hover:-translate-y-1 ${
                    active ? "opacity-100 ring-white/70" : "opacity-60 ring-white/10 group-hover:opacity-100"
                  }`}
                />
              </span>
              <span className="mt-3 block text-[13px] leading-snug">
                <strong className={`transition-colors duration-300 ${active ? "text-ink" : "text-white/80"}`}>
                  {note.title}.{" "}
                </strong>
                <span className="font-normal text-mute">{note.detail}</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenGallery}
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 px-3.5 text-[13px] text-mute transition-colors duration-200 hover:border-white/30 hover:text-ink"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8.5 2h3.5v3.5M5.5 12H2V8.5M12 2 8 6M2 12l4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Ver en grande
        </button>
        <div className="flex gap-2">
          <button type="button" aria-label="Capturas anteriores" onClick={() => scrollByCard(-1)} className={roundButton}>
            <Chevron direction="left" />
          </button>
          <button type="button" aria-label="Capturas siguientes" onClick={() => scrollByCard(1)} className={roundButton}>
            <Chevron direction="right" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={direction === "left" ? "M10 3.5 5.5 8 10 12.5" : "M6 3.5 10.5 8 6 12.5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ActionLinks({ project }: { project: FeaturedProject }) {
  if (!project.demoUrl && !project.repoUrl) {
    return <p className="text-sm leading-relaxed text-mute">Publicado en App Store y Google Play.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-apple px-5 text-sm font-medium text-white transition-[background-color,transform] duration-150 hover:bg-apple-hover active:scale-[0.97]"
        >
          {project.demoLabel}
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          >
            <path d="M4 2.5h5.5V8M9.5 2.5 2.5 9.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ) : null}
      {project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-5 text-sm text-ink transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.06]"
        >
          Ver código
        </a>
      ) : null}
    </div>
  );
}

const cardLabel = "text-[11px] font-medium uppercase tracking-[0.14em] text-mute";

export function AppleScrollyProject({
  project,
  anchor,
  divider = true,
}: {
  project: FeaturedProject;
  anchor?: string;
  divider?: boolean;
}) {
  const [shot, setShot] = useState(project.features?.[0]?.shot ?? project.shots[0] ?? project.mockupUrl);
  const [paused, setPaused] = useState(false);
  const [gallery, setGallery] = useState<number | null>(null);

  const selectShot = useCallback((src: string, source: "auto" | "user") => {
    if (source === "user") setPaused(true);
    setShot(src);
  }, []);

  // La galería abre en la captura que se está viendo y, al moverse, la deja seleccionada.
  const openGallery = useCallback(() => {
    setPaused(true);
    setGallery(Math.max(0, project.shots.indexOf(shot)));
  }, [project.shots, shot]);

  const onGalleryIndex = useCallback(
    (index: number) => {
      setGallery(index);
      setShot(project.shots[index]);
    },
    [project.shots],
  );

  return (
    <section
      id={anchor ?? project.id}
      className={`scroll-mt-28 overflow-x-clip px-5 md:px-8 ${
        divider ? "border-t border-white/[0.06] py-20 md:py-28" : "pb-20 pt-14 md:pb-28 md:pt-20"
      }`}
    >
      <div className="mx-auto min-w-0 max-w-6xl">
        <Reveal as="p" blur={6} className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
          {project.category}
        </Reveal>
        <RevealText text={project.name} className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl" />
        <Reveal as="p" delay={0.12} className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">
          {project.tagline}
        </Reveal>

        <Reveal delay={0.18} className="mt-8">
          <p className={cardLabel}>La solución</p>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-mute">{project.description}</p>
        </Reveal>

        <div className="mt-12 space-y-14">
          {project.hotspots ? (
            <Reveal className="flex justify-center">
              <HardwareBreakdown shot={project.mockupUrl} alt={project.name} hotspots={project.hotspots} />
            </Reveal>
          ) : null}
          {project.features ? (
            <Reveal>
              <FeatureTabs
                features={project.features}
                deviceType={project.deviceType}
                shot={shot}
                caption={describeShot(shot)}
                paused={paused}
                onTogglePause={() => setPaused((value) => !value)}
                onSelectShot={selectShot}
                onExpand={openGallery}
              />
            </Reveal>
          ) : (
            <Reveal className="relative mx-auto w-fit">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                style={{ background: "var(--glow)" }}
              />
              <ProjectMockup
                src={shot}
                alt={project.name}
                frame={project.frame}
                videoUrl={project.videoUrl}
                interactive={false}
              />
            </Reveal>
          )}
        </div>

        {project.shots.length > 1 ? (
          <Reveal className="mt-8">
            <ShotCarousel
              shots={project.shots}
              selected={shot}
              frame={project.frame}
              onSelect={(src) => selectShot(src, "user")}
              onOpenGallery={openGallery}
            />
          </Reveal>
        ) : null}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Reveal>
            <SpotlightCard className="ambient glass h-full rounded-3xl p-6">
              <p className={cardLabel}>El reto</p>
              <p className="mt-3 text-[15px] leading-relaxed">{project.problem}</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.07}>
            <SpotlightCard className="ambient glass h-full rounded-3xl p-6">
              <p className={cardLabel}>Resultados</p>
              <ul className="mt-3 space-y-4">
                {project.metrics.map((metric) => (
                  <li key={metric.value}>
                    <p className="text-base font-semibold">
                      <CountUp value={metric.value} />
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{metric.detail}</p>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.14}>
            <SpotlightCard className="ambient glass h-full rounded-3xl p-6">
              <p className={cardLabel}>Tecnologías</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <ActionLinks project={project} />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      <Lightbox
        shots={project.shots}
        index={gallery}
        label={project.name}
        onIndexChange={onGalleryIndex}
        onClose={() => setGallery(null)}
      />
    </section>
  );
}
