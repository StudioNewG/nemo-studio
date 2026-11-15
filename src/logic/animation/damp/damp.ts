// Amorti exponentiel : chaque image parcourt une part fixe de l'écart restant, indépendante du nombre
// d'images par seconde. Un grand écart part vite puis freine, un petit écart reste précis.
export function damp(current: number, target: number, stiffness: number, deltaSeconds: number) {
  return target + (current - target) * Math.exp(-stiffness * deltaSeconds)
}
