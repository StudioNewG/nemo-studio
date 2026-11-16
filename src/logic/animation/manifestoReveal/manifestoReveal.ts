export function litWordCount(progress: number, wordCount: number) {
  return Math.floor(Math.min(Math.max((progress - 0.05) / 0.8, 0), 1) * wordCount)
}
