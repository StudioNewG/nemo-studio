function detectDelimiter(firstLine: string): string {
  const semicolons = firstLine.split(';').length
  const commas = firstLine.split(',').length
  return semicolons > commas ? ';' : ','
}

export function parseCsv(text: string): string[][] {
  const content = text.replace(/^\uFEFF/, '')
  const delimiter = detectDelimiter(content.split(/\r?\n/, 1)[0] ?? '')
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let isQuoted = false

  for (let index = 0; index < content.length; index += 1) {
    const char = content[index]
    if (isQuoted) {
      if (char === '"' && content[index + 1] === '"') {
        field += '"'
        index += 1
      } else if (char === '"') {
        isQuoted = false
      } else {
        field += char
      }
    } else if (char === '"') {
      isQuoted = true
    } else if (char === delimiter) {
      row.push(field)
      field = ''
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && content[index + 1] === '\n') index += 1
      row.push(field)
      rows.push(row)
      row = []
      field = ''
    } else {
      field += char
    }
  }
  row.push(field)
  rows.push(row)

  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ''))
}
