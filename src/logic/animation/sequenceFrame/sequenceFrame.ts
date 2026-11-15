// Image de la suite à afficher pour une progression de 0 à 1 : la plus proche, sans fondu entre deux images,
// qui montrerait le cheval en double à l'arrêt.
export function sequenceFrame(progress: number, frameCount: number) {
  return Math.round(Math.min(Math.max(progress, 0), 1) * (frameCount - 1))
}
