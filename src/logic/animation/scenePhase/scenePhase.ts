export function phaseAt(thresholds: readonly number[], tick: number) {
  return thresholds.reduce((phase, threshold, index) => (tick >= threshold ? index : phase), 0)
}
