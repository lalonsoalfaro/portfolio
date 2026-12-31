import { memo } from 'react'
import type { MotionValue } from 'motion/react'
import { AnimatedCards } from './stages/CardsStage'
import { AnimatedSplit } from './stages/SplitUiStage'
import { AnimatedMockup } from './stages/MockupStage'
import { AnimatedFlow } from './stages/FlowStage'
import type { ShowcaseItems } from './showcase.types'

export const StickyStage = memo(function StickyStage({ items, progress, near }: {
  items: ShowcaseItems; progress: MotionValue<number>; near: boolean
}) {
  return <div aria-hidden="true" className="min-w-0">
    <div className="sticky top-0 flex h-[100svh] items-center">
      <div className="relative isolate h-[min(640px,80svh)] w-full overflow-hidden rounded-media bg-cream">
        <AnimatedCards visual={items[0].visual} progress={progress} near={near} />
        <AnimatedSplit visual={items[1].visual} progress={progress} />
        <AnimatedMockup visual={items[2].visual} progress={progress} />
        <AnimatedFlow visual={items[3].visual} progress={progress} />
      </div>
    </div>
  </div>
})
