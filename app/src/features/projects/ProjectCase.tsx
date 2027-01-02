import { useRef, useSyncExternalStore } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Action, Button } from '@/components/ui/button'
import { TechnologyLabel } from './TechnologyLabel'
import type { Project, Shot } from './projects.types'

const desktop = window.matchMedia('(min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)')
function subscribe(listener: () => void) {
  desktop.addEventListener('change', listener)
  return () => desktop.removeEventListener('change', listener)
}

function Details({ project }: { project: Project }) {
  const label = <>Ver código <ArrowUpRight size={18} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>
  return <div className="min-w-0">
    <h3 className="text-heading lg:text-heading-lg">{project.title}</h3>
    <p className="mt-4 max-w-2xl text-body text-muted-foreground">{project.description}</p>
    <ul className="my-6 flex flex-wrap gap-2">
      {project.stack.map(name => <li key={name}><Badge><TechnologyLabel name={name} /></Badge></li>)}
    </ul>
    {project.repository ? <Action href={project.repository}>{label}</Action>
      : <span className="[&>button:disabled]:opacity-100 [&>button:disabled]:cursor-not-allowed">
          <Button disabled title="Enlace al repositorio pendiente">{label}</Button>
        </span>}
  </div>
}

function Screenshot({ shot, index }: { shot: Shot; index: number }) {
  return <figure>
    <img src={shot.src} alt={shot.caption} width={1920} height={1440} loading="lazy" decoding="async"
      className="aspect-[4/3] w-full rounded-2xl object-contain" />
    <figcaption className="mt-3 flex items-baseline gap-3 text-sm text-muted-foreground">
      <span className="shrink-0 font-mono text-xs font-medium text-foreground tabular-nums">0{index + 1} / 05</span>
      {shot.caption}
    </figcaption>
  </figure>
}

function Layer({ shot, index, progress }: { shot: Shot; index: number; progress: MotionValue<number> }) {
  const start = index / 5
  const range = [Math.max(0, start - 0.06), start + 0.02, start + 0.14, Math.min(1, start + 0.22)]
  const opacity = useTransform(progress, range, [index === 0 ? 1 : 0, 1, 1, index === 4 ? 1 : 0])
  const y = useTransform(progress, range, [index === 0 ? 0 : 28, 0, 0, index === 4 ? 0 : -28])
  return <motion.div className="col-start-1 row-start-1 pointer-events-none" style={{ opacity, y }}>
    <Screenshot shot={shot} index={index} />
  </motion.div>
}

function ScrollCase({ project }: { project: Project }) {
  const target = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  return <article id={project.id} ref={target} className="relative h-[360svh]">
    <div className="sticky top-0 grid h-svh grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-10 pt-20">
      <Details project={project} />
      <div className="grid min-w-0">
        {project.shots.map((shot, index) =>
          <Layer key={shot.src} shot={shot} index={index} progress={scrollYProgress} />)}
      </div>
    </div>
  </article>
}

export function ProjectCase({ project }: { project: Project }) {
  const animated = useSyncExternalStore(subscribe, () => desktop.matches)
  if (animated) return <ScrollCase project={project} />
  return <article id={project.id} className="grid min-w-0 gap-8">
    <Details project={project} />
    <div className="grid gap-6 md:grid-cols-2">
      {project.shots.map((shot, index) => <Screenshot key={shot.src} shot={shot} index={index} />)}
    </div>
  </article>
}
