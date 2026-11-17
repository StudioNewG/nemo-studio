const smallestScale = 0.9

// La taille du bloc selon la position de son haut dans l'écran : réduit en bas, plein en haut.
export function scrollGrowth(blockTop: number, viewportHeight: number) {
  const progress = Math.min(Math.max(1 - blockTop / viewportHeight, 0), 1)
  return smallestScale + (1 - smallestScale) * progress
}
