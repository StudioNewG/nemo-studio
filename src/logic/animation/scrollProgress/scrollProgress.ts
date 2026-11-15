// Part de la section déjà défilée, de 0 à 1, à partir du haut de la section mesuré dans l'écran.
export function scrollProgress(sectionTop: number, sectionHeight: number, viewportHeight: number) {
  const scrollableDistance = sectionHeight - viewportHeight
  if (scrollableDistance <= 0) return 0
  return Math.min(Math.max(-sectionTop / scrollableDistance, 0), 1)
}
