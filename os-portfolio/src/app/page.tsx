import { AppleScrollyProject } from "@/components/apple/AppleScrollyProject";
import { BentoGrid } from "@/components/apple/BentoGrid";
import { CommandBar } from "@/components/apple/CommandBar";
import { FanImpact } from "@/components/apple/FanImpact";
import { Footer } from "@/components/apple/Footer";
import { HeroSection } from "@/components/apple/HeroSection";
import { Navbar } from "@/components/apple/Navbar";
import { RoleSpec } from "@/components/apple/RoleSpec";
import { SectionIntro } from "@/components/apple/SectionIntro";
import { SpotlightWrapper } from "@/components/apple/SpotlightWrapper";
import { visibleProjects } from "@/data/portfolioData";

/**
 * Mes en que se generó el sitio. Se calcula aquí, en el servidor, y viaja como texto:
 * así el pie no cambia entre lo que se genera y lo que ve el navegador.
 */
const updated = new Intl.DateTimeFormat("es-MX", {
  month: "long",
  year: "numeric",
  timeZone: "America/Mexico_City",
}).format(new Date());

export default function Page() {
  const [app, ...others] = visibleProjects;

  return (
    <SpotlightWrapper>
      <Navbar />
      <main id="contenido">
        <HeroSection />
        <RoleSpec />
        {app ? <AppleScrollyProject project={app} anchor="trabajo" /> : null}
        <FanImpact />
        {others.length > 0 ? (
          <>
            <SectionIntro
              id="full-stack"
              eyebrow="Full-stack"
              title="La misma afición, en cada canal."
              text="Además de la app, se desarrollaron la tienda oficial en línea y el servicio a palcos del estadio: comercio electrónico, pagos y operación del día de partido."
            />
            {others.map((project, index) => (
              <AppleScrollyProject key={project.id} project={project} divider={index > 0} />
            ))}
          </>
        ) : null}
        <BentoGrid />
        <Footer updated={updated} />
      </main>
      <CommandBar />
    </SpotlightWrapper>
  );
}
