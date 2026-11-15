export function sequenceFrame(progress: number, frameCount: number) {
  const position = Math.min(Math.max(progress, 0), 1) * (frameCount - 1)
  const current = Math.floor(position)
  const blend = position - current
  return { current, next: blend > 0 ? current + 1 : current, blend }
}
