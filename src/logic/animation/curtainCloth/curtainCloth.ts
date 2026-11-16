export type CurtainCloth = {
  columns: number
  rows: number
  frameCount: number
  fps: number
  flat: Float32Array
  // Écart de chaque sommet à sa place à plat, image après image : x, y, z en fraction de l'écran.
  offsets: Float32Array
}

const headerBytes = 24

export function decodeCurtainCloth(bytes: ArrayBuffer): CurtainCloth {
  const view = new DataView(bytes)
  const magic = String.fromCharCode(...new Uint8Array(bytes, 0, 4))
  if (magic !== 'NCRT') throw new Error('Simulation de rideau illisible')
  const columns = view.getUint16(4, true)
  const rows = view.getUint16(6, true)
  const frameCount = view.getUint16(8, true)
  const fps = view.getUint16(10, true)
  const overhang = view.getFloat32(12, true)
  const lengthRatio = view.getFloat32(16, true)
  const quantum = view.getFloat32(20, true)
  const valueCount = columns * rows * 3
  const steps = new Int16Array(bytes, headerBytes, frameCount * valueCount)
  const offsets = new Float32Array(frameCount * valueCount)
  const running = new Int32Array(valueCount)
  for (let frame = 0; frame < frameCount; frame += 1) {
    for (let index = 0; index < valueCount; index += 1) {
      running[index]! += steps[frame * valueCount + index]!
      offsets[frame * valueCount + index] = running[index]! * quantum
    }
  }
  const flat = new Float32Array(valueCount)
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const vertex = (row * columns + column) * 3
      flat[vertex] = (column / (columns - 1) - 0.5) * overhang + 0.5
      flat[vertex + 1] = (row / (rows - 1)) * lengthRatio
    }
  }
  return { columns, rows, frameCount, fps, flat, offsets }
}

export function simulatedSeconds(cloth: CurtainCloth) {
  return (cloth.frameCount - 1) / cloth.fps
}

export function flatShape(cloth: CurtainCloth) {
  return cloth.flat.slice()
}

// Forme du tissu à un instant de la simulation, rapprochée du tissu à plat selon `relaxed` (0 à 1).
export function curtainShape(
  cloth: CurtainCloth,
  seconds: number,
  relaxed: number,
  shape: Float32Array,
) {
  const position = Math.min(Math.max(seconds * cloth.fps, 0), cloth.frameCount - 1)
  const current = Math.floor(position)
  const next = Math.min(current + 1, cloth.frameCount - 1)
  const blend = position - current
  const valueCount = cloth.flat.length
  const kept = 1 - relaxed
  for (let index = 0; index < valueCount; index += 1) {
    const from = cloth.offsets[current * valueCount + index]!
    const to = cloth.offsets[next * valueCount + index]!
    shape[index] = cloth.flat[index]! + (from + (to - from) * blend) * kept
  }
}
