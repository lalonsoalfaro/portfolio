import { StepCopy } from './StepCopy'
import { CardsStage } from './stages/CardsStage'
import { SplitUiStage } from './stages/SplitUiStage'
import { MockupStage } from './stages/MockupStage'
import { FlowStage } from './stages/FlowStage'
import type { ShowcaseItems } from './showcase.types'

function Scene({ visual }: { visual: ShowcaseItems[number]['visual'] }) {
  switch (visual.kind) {
    case 'cards': return <CardsStage visual={visual} stacked />
    case 'split-ui': return <SplitUiStage visual={visual} stacked />
    case 'mockup': return <MockupStage visual={visual} />
    case 'flow': return <FlowStage visual={visual} />
  }
}

export function StackedShowcase({ items }: { items: ShowcaseItems }) {
  return <ol className="wrap grid gap-section py-section">
    {items.map(item => <li key={item.id} id={item.id} className="mx-auto grid w-full min-w-0 max-w-2xl gap-8">
      <StepCopy item={item} stacked />
      <div className="grid min-w-0 items-center rounded-media bg-cream p-frame">
        <Scene visual={item.visual} />
      </div>
    </li>)}
  </ol>
}
