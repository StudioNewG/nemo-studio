export function nextStop(current: number, direction: number, isStrong: boolean, stopCount: number) {
  if (isStrong) return direction > 0 ? stopCount - 1 : 0
  return Math.min(Math.max(current + Math.sign(direction), 0), stopCount - 1)
}

// Un arrêt tombe sur une image entière : entre deux images, le fondu montrerait le cheval en double.
export function stopProgress(stop: number, stopCount: number, frameCount: number) {
  const lastFrame = frameCount - 1
  return Math.round((stop * lastFrame) / (stopCount - 1)) / lastFrame
}
