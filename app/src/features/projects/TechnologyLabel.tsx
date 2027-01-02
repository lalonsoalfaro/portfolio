import { technologies } from './projects.data'
import type { Technology } from './projects.types'

export function TechnologyLabel({ name, size = 16 }: { name: Technology; size?: number }) {
  const Icon = technologies[name]
  return <span className="inline-flex items-center gap-1.5">
    {typeof Icon === 'string'
      ? <i aria-hidden className={`devicon-${Icon} colored`} style={{ fontSize: size, lineHeight: 1 }} />
      : <Icon size={size} className="shrink-0" aria-hidden />}
    {name}
  </span>
}
