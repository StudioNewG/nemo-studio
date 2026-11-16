export const dropSeconds = 1.4
export const settleSeconds = 1

// Ressort un peu amorti : il dépasse d'environ 3 % puis revient, le rebond d'un tissu qui se pose.
const damping = 0.75
const stiffness = 4 / (damping * dropSeconds)
const dampedFrequency = stiffness * Math.sqrt(1 - damping ** 2)

function spring(seconds: number) {
  const decay = Math.exp(-damping * stiffness * seconds)
  return (
    1 -
    decay *
      (Math.cos(dampedFrequency * seconds) +
        ((damping * stiffness) / dampedFrequency) * Math.sin(dampedFrequency * seconds))
  )
}

export function curtainUnroll(seconds: number) {
  if (seconds <= 0) return 0
  if (seconds >= dropSeconds) return 1
  // Le reste du ressort à la fin est rattrapé peu à peu, pour arriver pile à 1.
  return spring(seconds) + (1 - spring(dropSeconds)) * (seconds / dropSeconds)
}

export function foldDepth(seconds: number) {
  if (seconds < dropSeconds) {
    const share = Math.max(seconds, 0) / dropSeconds
    return 0.6 + 0.6 * share * share * (3 - 2 * share)
  }
  return 1.2 * Math.exp(-(seconds - dropSeconds) * 4.5)
}
