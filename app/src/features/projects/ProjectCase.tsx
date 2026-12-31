import { ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Action } from '@/components/ui/button'
import { CodeBlock } from '@/components/shared/CodeBlock'
import { urbanSystem } from './projects.data'
import type { Project } from './projects.types'

export function ProjectCase({ project }: { project: Project }) {
  const architecture = project.id === urbanSystem.id
  const { media } = project
  return <article id={project.id} className="grid min-w-0 items-center gap-8 md:grid-cols-2 lg:gap-16">
    <div className={architecture ? 'min-w-0' : 'min-w-0 md:order-last'}>
      <h3 className="text-heading">{project.title}</h3>
      <p className="prose-copy mt-4">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map(tech => <li key={tech}><Badge>{tech}</Badge></li>)}
      </ul>
      <div className="actions mt-7">
        <Action href={project.demo ?? project.repository!}>
          {project.demo ? 'Ver proyecto' : 'Ver código'} <ArrowUpRight size={18} aria-hidden />
        </Action>
        <Action variant="ghost" href={media.src}>Ampliar captura</Action>
      </div>
    </div>
    <div className="min-w-0 rounded-media bg-stone p-frame">
      {architecture ? <CodeBlock /> :
        <img src={media.src} width={media.width} height={media.height} loading="lazy" alt={media.alt} className="window" />}
    </div>
  </article>
}
