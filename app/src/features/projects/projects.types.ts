import type { technologies } from './projects.data'

export type Technology = keyof typeof technologies
export type Shot = { src: string; caption: string }
export type Project = {
  id: string
  title: string
  description: string
  repository: string | null
  stack: Technology[]
  shots: [Shot, Shot, Shot, Shot, Shot]
}
