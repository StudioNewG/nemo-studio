export function sectionProgress(rect: { top: number; height: number }, viewportHeight: number) {
  const scrollable = rect.height - viewportHeight
  if (scrollable <= 0) return 0
  return Math.min(Math.max(-rect.top / scrollable, 0), 1)
}
