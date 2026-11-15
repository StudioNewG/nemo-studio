export function easeInOutCubic(time: number) {
  return time < 0.5 ? 4 * time ** 3 : 1 - (-2 * time + 2) ** 3 / 2
}

export function easeOutCubic(time: number) {
  return 1 - (1 - time) ** 3
}
