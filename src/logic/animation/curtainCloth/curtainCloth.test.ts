import { describe, expect, test } from 'vitest'

import {
  curtainShape,
  decodeCurtainCloth,
  flatShape,
  simulatedSeconds,
} from '@/logic/animation/curtainCloth/curtainCloth'

// Un tissu de 2 × 2 sommets sur 2 images, écrit comme le fait le script Blender.
function clothBytes() {
  const quantum = 1 / 4096
  const header = new ArrayBuffer(24)
  const view = new DataView(header)
  ;[...'NCRT'].forEach((letter, index) => view.setUint8(index, letter.charCodeAt(0)))
  view.setUint16(4, 2, true)
  view.setUint16(6, 2, true)
  view.setUint16(8, 2, true)
  view.setUint16(10, 30, true)
  view.setFloat32(12, 1, true)
  view.setFloat32(16, 1, true)
  view.setFloat32(20, quantum, true)
  const firstFrame = [0, -4096, 0, 0, -4096, 0, 0, -4096, 0, 0, -4096, 0]
  const secondFrameChange = [0, 4096, 410, 0, 4096, 410, 0, 4096, 410, 0, 4096, 410]
  const body = new Int16Array([...firstFrame, ...secondFrameChange])
  const bytes = new Uint8Array(24 + body.byteLength)
  bytes.set(new Uint8Array(header), 0)
  bytes.set(new Uint8Array(body.buffer), 24)
  return bytes.buffer
}

describe('decodeCurtainCloth', () => {
  test('lit la taille du tissu et la durée de la simulation', () => {
    const cloth = decodeCurtainCloth(clothBytes())

    expect([cloth.columns, cloth.rows, cloth.frameCount, cloth.fps]).toEqual([2, 2, 2, 30])
    expect(simulatedSeconds(cloth)).toBeCloseTo(1 / 30)
  })

  test('refuse un fichier qui n’est pas une simulation de rideau', () => {
    const notCloth = new ArrayBuffer(24)

    expect(() => decodeCurtainCloth(notCloth)).toThrow()
  })
})

describe('flatShape', () => {
  test('place le tissu tendu à plat sur tout l’écran, haut de la page en haut', () => {
    const cloth = decodeCurtainCloth(clothBytes())

    const flat = flatShape(cloth)

    expect([...flat]).toEqual([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0])
  })
})

describe('curtainShape', () => {
  test('montre la première image au début de la descente', () => {
    const cloth = decodeCurtainCloth(clothBytes())
    const shape = new Float32Array(12)

    curtainShape(cloth, 0, 0, shape)

    expect(shape[1]).toBeCloseTo(-1)
    expect(shape[2]).toBeCloseTo(0)
  })

  test('passe en douceur d’une image à la suivante', () => {
    const cloth = decodeCurtainCloth(clothBytes())
    const shape = new Float32Array(12)

    curtainShape(cloth, 1 / 60, 0, shape)

    expect(shape[1]).toBeCloseTo(-0.5)
    expect(shape[2]).toBeCloseTo(0.05, 2)
  })

  test('reste sur la dernière image une fois la simulation finie', () => {
    const cloth = decodeCurtainCloth(clothBytes())
    const shape = new Float32Array(12)

    curtainShape(cloth, 5, 0, shape)

    expect(shape[1]).toBeCloseTo(0)
    expect(shape[2]).toBeCloseTo(0.1, 2)
  })

  test('retrouve le tissu tendu à plat une fois les plis détendus', () => {
    const cloth = decodeCurtainCloth(clothBytes())
    const shape = new Float32Array(12)

    curtainShape(cloth, 5, 1, shape)

    expect([...shape]).toEqual([...flatShape(cloth)])
  })
})
