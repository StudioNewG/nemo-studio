export function activeRow(rowTops: number[], lineY: number) {
  return rowTops.reduce((current, top, index) => (top < lineY ? index : current), 0)
}
