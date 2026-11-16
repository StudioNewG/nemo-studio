// Le premier 16 % du défilement replie l'éventail, la suite traverse les projets un à un en profondeur.
const fanShare = 0.16
const tunnelShare = 0.78
const depthGap = 1500

const clamp = (value: number) => Math.min(Math.max(value, 0), 1)
const smooth = (value: number) => value * value * (3 - 2 * value)
const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount

function travel(count: number, progress: number) {
  return clamp((progress - fanShare) / tunnelShare) * (count - 1)
}

export function workPose(index: number, count: number, progress: number, viewportWidth: number) {
  const fanAmount = smooth(clamp(progress / fanShare))
  const centered = index - (count - 1) / 2
  const fan = {
    x: centered * viewportWidth * 0.25,
    y: Math.abs(centered) * 30,
    z: -Math.abs(centered) * 220 - 260,
    rotateY: -centered * 18,
    rotateZ: centered * 2.4,
    blur: 0,
    opacity: 1,
  }
  const distance = index - travel(count, progress)
  const offAxis = Math.min(Math.abs(distance), 1)
  const tunnel = {
    x: Math.sin(index * 2.3) * viewportWidth * 0.22 * offAxis,
    y: Math.cos(index * 1.7) * 90 * offAxis,
    z: -distance * depthGap,
    rotateY: Math.sin(index * 2.3) * -10 * offAxis,
    rotateZ: 0,
    blur: Math.min(Math.abs(distance) * 9, 16),
    opacity: distance < 0 ? clamp(1 + distance * 3.5) : clamp(1.15 - Math.abs(distance) * 0.18),
  }
  const pose = Object.fromEntries(
    Object.keys(fan).map((key) => {
      const name = key as keyof typeof fan
      const value = lerp(fan[name], tunnel[name], fanAmount)
      return [name, Math.abs(value) < 1e-9 ? 0 : value]
    }),
  ) as typeof fan
  return { ...pose, fanAmount }
}

export function focusedProject(count: number, progress: number) {
  return Math.min(Math.max(Math.ceil(travel(count, progress) - 0.15), 0), count - 1)
}
