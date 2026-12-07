/**
 * Marco de teléfono para capturas de la app.
 * El tamaño lo fija la variable CSS --pw (ancho) del contenedor.
 */
export function PhoneFrame({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  /** Carga inmediata para lo que se ve al abrir la página. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-screen">
        <span aria-hidden="true" className="phone-island" />
        <img
          src={src}
          alt={alt}
          draggable={false}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="block h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
