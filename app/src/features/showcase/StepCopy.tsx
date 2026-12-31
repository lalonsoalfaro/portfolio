import { memo } from 'react'
import { Action } from '@/components/ui/button'
import type { ShowcaseItems } from './showcase.types'

function visualDescription(visual: ShowcaseItems[number]['visual']) {
  switch (visual.kind) {
    case 'cards': return visual.cards.map(card => card.media.alt).join(' ')
    case 'split-ui': return [visual.left.alt, visual.right.alt, ...visual.controls].join(' ')
    case 'mockup': return [visual.content.alt, visual.notification.title, visual.notification.body].join(' ')
    case 'flow': return visual.nodes.map(node => [node.label, node.detail].join(' ')).join(', ')
  }
}

export const StepCopy = memo(function StepCopy({ item, stacked }: { item: ShowcaseItems[number]; stacked?: boolean }) {
  return <div className="min-w-0 border-l-2 border-primary pl-5 focus-within:opacity-100">
    <span className="text-muted-foreground tabular-nums">{item.number}</span>
    <h3 className="mt-3 text-heading text-balance lg:text-heading-lg">{item.title}</h3>
    <p className="prose-copy mt-4">{item.description}</p>
    {!stacked && <p className="sr-only">{visualDescription(item.visual)}</p>}
    <div className="actions mt-6">
      <Action href={item.primaryCta.href}>{item.primaryCta.label}</Action>
      <Action variant="ghost" href={item.secondaryCta.href}>{item.secondaryCta.label}</Action>
    </div>
  </div>
})
