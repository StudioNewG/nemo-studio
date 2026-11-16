export function litWordCount(progress: number, wordCount: number) {
  return Math.floor(Math.min(Math.max((progress - 0.04) / 0.6, 0), 1) * wordCount)
}

// randomness, tiré une fois par lettre entre 0 et 1, décale le départ de chaque lettre.
export function letterScatter(progress: number, randomness: number) {
  const amount = Math.min(Math.max((progress - 0.62 - randomness * 0.2) / 0.18, 0), 1)
  return amount * amount * (3 - 2 * amount)
}
