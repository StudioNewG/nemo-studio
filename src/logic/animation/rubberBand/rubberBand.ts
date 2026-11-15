export function rubberBand(pull: number, limit: number) {
  return Math.sign(pull) * limit * (1 - Math.exp(-Math.abs(pull) / limit))
}
