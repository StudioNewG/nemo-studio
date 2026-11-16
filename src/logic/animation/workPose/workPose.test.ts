import { describe, expect, test } from 'vitest'

import { focusedProject, workPose } from '@/logic/animation/workPose/workPose'

const count = 4
const viewportWidth = 1400

describe('workPose', () => {
  test('au début, les projets sont en éventail, nets et visibles', () => {
    const start = 0

    const poses = [0, 1, 2, 3].map((index) => workPose(index, count, start, viewportWidth))

    expect(poses.map((pose) => pose.blur)).toEqual([0, 0, 0, 0])
    expect(poses.map((pose) => pose.opacity)).toEqual([1, 1, 1, 1])
    expect(poses[0]!.x).toBeLessThan(0)
    expect(poses[3]!.x).toBeGreaterThan(0)
  })

  test('à la fin, le dernier projet est net, de face et au centre', () => {
    const end = 1

    const lastProjectPose = workPose(3, count, end, viewportWidth)

    expect(lastProjectPose).toMatchObject({ x: 0, y: 0, z: 0, rotateY: 0, blur: 0 })
  })

  test('un projet déjà dépassé disparaît', () => {
    const end = 1

    expect(workPose(0, count, end, viewportWidth).opacity).toBe(0)
  })

  test('les projets à venir restent flous au loin', () => {
    const tunnelStart = 0.16

    const nextProjectPose = workPose(1, count, tunnelStart, viewportWidth)

    expect(nextProjectPose.blur).toBeGreaterThan(0)
    expect(nextProjectPose.z).toBeLessThan(0)
  })
})

describe('focusedProject', () => {
  test('montre le premier projet au début et le dernier à la fin', () => {
    const progressAtEnds = [0, 1]

    expect(progressAtEnds.map((progress) => focusedProject(count, progress))).toEqual([0, 3])
  })

  test('passe au projet suivant dès que le précédent s’efface', () => {
    const progressLeavingFirstProject = 0.16 + 0.78 * (0.3 / 3)

    expect(focusedProject(count, progressLeavingFirstProject)).toBe(1)
  })
})
