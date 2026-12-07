import { Reveal, RevealText } from "@/components/motion/Reveal";

export function SectionIntro({
  id,
  eyebrow,
  title,
  text,
}: {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-white/[0.06] px-5 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <Reveal as="p" blur={6} className="text-[12px] font-medium uppercase tracking-[0.16em] text-mute">
          {eyebrow}
        </Reveal>
        <RevealText text={title} className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl" />
        <Reveal as="p" delay={0.12} className="mt-4 max-w-2xl text-lg leading-relaxed text-mute">
          {text}
        </Reveal>
      </div>
    </section>
  );
}
