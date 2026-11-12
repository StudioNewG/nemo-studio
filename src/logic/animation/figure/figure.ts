export type FigureParts = { prefix: string; amount: number; decimals: number; suffix: string }

const figurePattern = /^(\D*?)(\d+(?:,\d+)?)(.*)$/

export function splitFigure(figure: string): FigureParts | null {
  const match = figurePattern.exec(figure)
  if (!match) return null
  const [, prefix = '', digits = '', suffix = ''] = match
  const decimals = digits.split(',')[1]?.length ?? 0
  return { prefix, amount: Number(digits.replace(',', '.')), decimals, suffix }
}

export function formatFigure({ prefix, decimals, suffix }: FigureParts, amount: number) {
  return `${prefix}${amount.toFixed(decimals).replace('.', ',')}${suffix}`
}
