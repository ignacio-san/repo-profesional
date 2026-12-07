/**
 * Sistema de movimiento del sitio.
 * Una curva para entradas, otra para hojas y diálogos, y tres duraciones.
 * Todo lo que se anima sale de aquí para que el sitio se mueva igual en todas partes.
 */

/** Entradas: arranque rápido y aterrizaje largo. */
export const EASE_OUT = [0.19, 1, 0.22, 1] as const;

/** Menús, hojas y diálogos: la curva de las hojas de iOS. */
export const EASE_SHEET = [0.32, 0.72, 0, 1] as const;

/** Cambios de estado de algo que ya está en pantalla. */
export const EASE_IN_OUT = [0.4, 0, 0.2, 1] as const;

export const DURATION = { quick: 0.18, base: 0.5, slow: 0.9 } as const;

/** Resortes sin rebote para piezas que siguen al usuario. */
export const SPRING = { type: "spring", stiffness: 200, damping: 26 } as const;
export const SPRING_SNAPPY = { type: "spring", stiffness: 420, damping: 36 } as const;

/**
 * Las entradas se disparan una sola vez, cuando la pieza ya asoma 64 px.
 * El margen va en píxeles y no en porcentaje: el final de la página nunca
 * sube más que el espacio reservado para la barra inferior.
 */
export const IN_VIEW = { once: true, margin: "0px 0px -64px 0px" } as const;
