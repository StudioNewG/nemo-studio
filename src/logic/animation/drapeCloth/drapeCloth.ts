/*
 * Simulation de tissu reprise du composant Drape Background de Kokonut UI
 * (https://kokonutui.com, @dorianbaffier), sous licence MIT :
 *
 * MIT License, Copyright (c) 2025 kokonutUI
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
 * associated documentation files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rights to use, copy, modify, merge, publish, distribute,
 * sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions: The above copyright notice and this
 * permission notice shall be included in all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
 *
 * Ajout pour le rideau de l'accueil : le tissu part enroulé sur la tringle et se déroule rangée
 * par rangée, l'ourlet d'abord, comme un store.
 */

// Simulation en px et en secondes, à pas fixe pour se comporter pareil à toute fréquence d'écran.
export const step = 1 / 60
const gravity = 980
const damping = 0.986
const iterations = 4
const minCell = 12
// Le haut est froncé sur la tringle : les attaches sont plus serrées que le tissu, l'excédent tombe en plis.
const gather = 0.8
const pleatPeriod = 4
const handRadius = 120
const handPush = 7
const handDrag = 2.4
// Raideur des liens à un point d'écart, qui gardent les plis ronds au lieu de les casser net.
const bend = 0.35

export const dropSeconds = 1.4
export const settleSeconds = 0.9

export type DrapeCloth = {
  cols: number
  rows: number
  rest: number
  spacing: number
  left: number
  top: number
  pos: Float32Array
  prev: Float32Array
  pinned: Uint8Array
  pins: Float32Array
  links: Uint32Array
  lengths: Float32Array
  stiffness: Float32Array
}

export type DrapeGrab = { index: number; x: number; y: number } | null

export type DrapeForces = {
  time: number
  wind: number
  hand: { x: number; y: number; vx: number; vy: number; on: boolean }
}

function createLinks(cols: number, rows: number, rest: number) {
  const links: number[] = []
  const lengths: number[] = []
  const stiffness: number[] = []
  const link = (a: number, b: number, length: number, stiff: number) => {
    links.push(a, b)
    lengths.push(length)
    stiffness.push(stiff)
  }
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * cols + i
      if (i + 1 < cols && j > 0) link(a, a + 1, rest, 1)
      if (j + 1 < rows) link(a, a + cols, rest, 1)
      if (i + 2 < cols && j > 0) link(a, a + 2, rest * 2, bend)
      if (j + 2 < rows) link(a, a + cols * 2, rest * 2, bend)
    }
  }
  return { links, lengths, stiffness }
}

export function createDrapeCloth(
  width: number,
  height: number,
  { columns, pleat }: { columns: number; pleat: number },
): DrapeCloth {
  const rest = Math.max(minCell, (width * 1.16) / columns / gather)
  const spacing = rest * gather
  const cols = Math.ceil((width * 1.16) / spacing) + 1
  // Plus long que l'écran, pour que l'ourlet soulevé par la brise ne découvre jamais le bas.
  const rows = Math.ceil((height * 1.3) / rest) + 1
  const left = (width - (cols - 1) * spacing) / 2
  const top = -rest * 0.5
  const count = cols * rows
  const pos = new Float32Array(count * 3)
  const pinned = new Uint8Array(count).fill(1)
  const pins = new Float32Array(cols * 3)

  // Plis un peu inégaux, comme un rideau froncé à la main.
  let phase = 0
  for (let i = 0; i < cols; i++) {
    const depth = pleat * Math.sin(phase) * (0.8 + 0.2 * Math.cos(i * 0.37))
    pins.set([left + i * spacing, top, depth], i * 3)
    phase += ((Math.PI * 2) / pleatPeriod) * (1 + 0.3 * Math.sin(i * 0.9))
  }
  for (let n = 0; n < count; n++) pos.set(pins.subarray((n % cols) * 3, (n % cols) * 3 + 3), n * 3)

  const { links, lengths, stiffness } = createLinks(cols, rows, rest)
  return {
    cols,
    rows,
    rest,
    spacing,
    left,
    top,
    pos,
    prev: pos.slice(),
    pinned,
    pins,
    links: Uint32Array.from(links),
    lengths: Float32Array.from(lengths),
    stiffness: Float32Array.from(stiffness),
  }
}

// Libère les rangées depuis l'ourlet : `share` de 0 (tout enroulé) à 1 (tout déroulé). La première reste sur la tringle.
export function releaseRows(cloth: DrapeCloth, share: number) {
  const firstFree = Math.max(1, cloth.rows - Math.round((cloth.rows - 1) * share))
  for (let j = firstFree; j < cloth.rows; j++) {
    for (let i = 0; i < cloth.cols; i++) cloth.pinned[j * cloth.cols + i] = 0
  }
}

export function releasedShare(seconds: number) {
  const share = Math.min(Math.max(seconds / dropSeconds, 0), 1)
  return share * share * (3 - 2 * share)
}

export function flatPosition(cloth: DrapeCloth, vertex: number): [number, number] {
  const column = vertex % cloth.cols
  const row = Math.floor(vertex / cloth.cols)
  return [cloth.left + column * cloth.spacing, cloth.top + row * cloth.rest]
}

const acceleration: [number, number, number] = [0, 0, 0]

function accelerate(x: number, y: number, forces: DrapeForces) {
  const { time, wind, hand } = forces
  acceleration[0] = 0
  acceleration[1] = gravity
  acceleration[2] = 0
  if (wind > 0) {
    // Des rafales : des ondes lentes qui traversent le rideau et enflent.
    const gust =
      Math.sin(x * 0.006 + time * 0.9) * 0.6 + Math.sin(x * 0.013 - time * 1.7 + y * 0.004) * 0.4
    const swell = 0.6 + 0.4 * Math.sin(time * 0.35)
    acceleration[2] += gust * swell * wind * 260 * (y / 600)
    acceleration[0] += Math.sin(time * 0.5 + y * 0.003) * wind * 30
  }
  if (hand.on) {
    const dx = x - hand.x
    const dy = y - hand.y
    const distanceSquared = dx * dx + dy * dy
    if (distanceSquared < handRadius * handRadius) {
      const fall = 1 - Math.sqrt(distanceSquared) / handRadius
      const force = fall * fall
      acceleration[2] += force * handPush * 1000
      acceleration[0] += force * hand.vx * handDrag * 60
      acceleration[1] += force * hand.vy * handDrag * 60
    }
  }
  return acceleration
}

function integrate(cloth: DrapeCloth, forces: DrapeForces) {
  const { pos, prev, pinned } = cloth
  const stepSquared = step * step
  for (let n = 0; n < pinned.length; n++) {
    if (pinned[n]) continue
    const k = n * 3
    const x = pos[k]!
    const y = pos[k + 1]!
    const z = pos[k + 2]!
    const [ax, ay, az] = accelerate(x, y, forces)
    const vx = (x - prev[k]!) * damping
    const vy = (y - prev[k + 1]!) * damping
    const vz = (z - prev[k + 2]!) * damping
    prev[k] = x
    prev[k + 1] = y
    prev[k + 2] = z
    pos[k] = x + vx + ax * stepSquared
    pos[k + 1] = y + vy + ay * stepSquared
    pos[k + 2] = z + vz + az * stepSquared
  }
}

function satisfyLinks(cloth: DrapeCloth, grab: DrapeGrab) {
  const { pos, pinned, links, lengths, stiffness, pins, cols } = cloth
  for (let iteration = 0; iteration < iterations; iteration++) {
    for (let l = 0; l < lengths.length; l++) {
      const a = links[l * 2]!
      const b = links[l * 2 + 1]!
      const wa = 1 - pinned[a]!
      const wb = 1 - pinned[b]!
      if (wa + wb === 0) continue
      const ka = a * 3
      const kb = b * 3
      const dx = pos[kb]! - pos[ka]!
      const dy = pos[kb + 1]! - pos[ka + 1]!
      const dz = pos[kb + 2]! - pos[ka + 2]!
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1
      const difference = (distance - lengths[l]!) / distance
      // Les liens de flexion ne résistent qu'à l'écrasement, pour garder des plis souples.
      if (stiffness[l]! < 1 && difference > 0) continue
      const share = (difference * stiffness[l]!) / (wa + wb)
      pos[ka] = pos[ka]! + dx * share * wa
      pos[ka + 1] = pos[ka + 1]! + dy * share * wa
      pos[ka + 2] = pos[ka + 2]! + dz * share * wa
      pos[kb] = pos[kb]! - dx * share * wb
      pos[kb + 1] = pos[kb + 1]! - dy * share * wb
      pos[kb + 2] = pos[kb + 2]! - dz * share * wb
    }
    if (grab) {
      pos[grab.index * 3] = grab.x
      pos[grab.index * 3 + 1] = grab.y
    }
    for (let n = 0; n < pinned.length; n++) {
      if (pinned[n]) pos.set(pins.subarray((n % cols) * 3, (n % cols) * 3 + 3), n * 3)
    }
  }
}

export function stepDrape(cloth: DrapeCloth, forces: DrapeForces, grab: DrapeGrab = null) {
  integrate(cloth, forces)
  satisfyLinks(cloth, grab)
}
