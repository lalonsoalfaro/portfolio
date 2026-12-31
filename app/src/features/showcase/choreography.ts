import { cubicBezier, type MotionValue } from 'motion/react'

export type StageProps<T> = { visual: T; progress: MotionValue<number> }
export const spring = { stiffness: 140, damping: 30, mass: 0.4, restDelta: 0.001 }
export const stepAt = (p: number) => Math.max(0, Math.min(3, Math.floor(p * 4)))
export const E_OUT = cubicBezier(0.16, 1, 0.3, 1)
export const E_IO = cubicBezier(0.65, 0, 0.35, 1)
export const lin = (p: number) => p

export const cards = {
  slide: [0.06, 0.23], x: ['0%', '-40%'],
  exit: [0.22, 0.27], exitX: [0, -32],
}
export function highlight(i: number, count: number) {
  const [start, end] = cards.slide
  const width = (end - start) / count
  const from = start + i * width
  const opacity = [i === 0 ? 1 : 0, 1, i === count - 1 ? 1 : 0]
  return {
    range: [from, from + width / 2, from + width],
    opacity, scale: opacity.map(value => value ? 1 : 0.97),
  }
}

export const split = {
  enter: [0.23, 0.29], reveal: ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)'],
  controls: [0.28, 0.34], controlsY: [16, 0], hideControls: [0.48, 0.52],
  aside: [0.50, 0.58], scale: [1, 0.72], x: ['0%', '-28%'], exit: [0.58, 0.62],
}
export const mockup = {
  enter: [0.50, 0.58], scale: [0.92, 1],
  center: [0.50, 0.58, 0.62], x: ['70%', '22%', '0%'],
  scroll: [0.60, 0.69], scrollY: (ratio: number) => ['0%', `-${ratio * 100}%`],
  notify: [0.67, 0.71], notifyScale: [0.94, 1],
  parallax: [0.67, 0.75], y: [32, -12],
  exit: [0.73, 0.78], exitScale: [1, 0.96],
}
export const flow = {
  enter: [0.73, 0.78], y: [16, 0],
  node(i: number, count: number) {
    const start = 0.76 + i * (0.07 / (count - 1))
    return [start, start + 0.03]
  },
}
export const show = [0, 1]
export const hide = [1, 0]
