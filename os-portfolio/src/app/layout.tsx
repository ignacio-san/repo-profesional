import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const title = "Ignacio Sánchez — Full-Stack Lead · Mobile & Fan Engagement";
const description =
  "App oficial del Club León (iOS/Android), notificaciones en tiempo real y experiencia del aficionado.";

/**
 * Dirección pública del sitio. Netlify la entrega en `URL` al compilar;
 * hace falta para que la imagen de vista previa lleve una dirección completa.
 */
function siteUrl() {
  try {
    return new URL(process.env.URL ?? "http://localhost:3000");
  } catch {
    return new URL("http://localhost:3000");
  }
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title,
  description,
  // Así se ve el enlace al compartirlo por WhatsApp, correo o redes.
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Ignacio Sánchez",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Full-Stack Lead, Mobile & Fan Engagement: la app oficial del Club León en tres pantallas.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

/**
 * Sin JavaScript no hay animaciones de entrada: el contenido se muestra completo.
 *
 * El bloque va dentro de <body>, no de <head>: Netlify inserta un comentario propio
 * en el <head> de cada página y, con un <noscript> ahí, React no logra hidratar el
 * documento (error 418) y vuelve a pintarlo completo en el navegador.
 */
const noScriptStyles =
  "[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}[data-draw]{stroke-dasharray:none!important}[data-rule]{background-size:100% 1px!important}[data-toggle]{background-color:#2fb37f!important}[data-knob]{transform:translateX(16px)!important}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <noscript>
          <style>{noScriptStyles}</style>
        </noscript>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Saltar al contenido
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
