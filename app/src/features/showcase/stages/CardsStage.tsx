import { motion, useTransform } from 'motion/react'
import { cards, E_IO, hide, highlight, lin, type StageProps } from '../choreography'
import { memo } from 'react'
import { Badge } from '@/components/ui/badge'
import { ShowcaseMedia } from '../media/ShowcaseMedia'
import type { CardsItem } from '../showcase.types'

export const CardsStage = memo(function CardsStage({ visual, stacked }: {
  visual: CardsItem['visual']; stacked: boolean
}) {
  return <div className={stacked ? 'flex min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pb-3' : 'grid grid-cols-3 gap-2'}>
    {visual.cards.map(card => <figure key={card.id}
      className={'rounded-control bg-background p-2 ring-2 ring-inset ring-[#6c63ff] [&_img]:border-0 ' + (stacked ? 'w-4/5 shrink-0 snap-start' : 'min-w-0')}>
      <ShowcaseMedia media={card.media} />
      <figcaption className="mt-3 grid justify-items-start gap-2 text-sm font-medium">
        {card.title}<Badge>{card.badge}</Badge>
      </figcaption>
    </figure>)}
  </div>
})

type Props = StageProps<CardsItem['visual']> & { near: boolean }

function ProblemCard({ progress, visual, index }: Pick<Props, 'visual' | 'progress'> & { index: number }) {
  const card = visual.cards[index]
  const cue = highlight(index, visual.cards.length)
  const scale = useTransform(progress, cue.range, cue.scale, { ease: E_IO })
  const opacity = useTransform(progress, cue.range, cue.opacity, { ease: E_IO })
  return <motion.figure style={{ scale }} className="relative min-w-0 rounded-control bg-background p-3 ring-1 ring-inset ring-[#6c63ff]">
    <motion.div style={{ opacity }} className="absolute inset-0 rounded-control border-2 border-[#6c63ff]" />
    <div className="grid aspect-[5/4] items-center rounded-control [&_img]:border-0">
      <ShowcaseMedia media={card.media} />
    </div>
    <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 font-medium">
      {card.title}<motion.span style={{ opacity }}><Badge>{card.badge}</Badge></motion.span>
    </figcaption>
  </motion.figure>
}

export const AnimatedCards = memo(function AnimatedCards({ visual, progress, near }: Props) {
  const x = useTransform(progress, cards.slide, cards.x, { ease: lin })
  const exitX = useTransform(progress, cards.exit, cards.exitX, { ease: E_IO })
  const opacity = useTransform(progress, cards.exit, hide, { ease: E_IO })
  return <motion.div className="absolute inset-0 z-10 flex items-center p-frame"
    style={{ x: exitX, opacity, willChange: near ? 'transform' : 'auto' }}>
    <motion.div className="grid w-[166.666667%] shrink-0 grid-flow-col auto-cols-fr gap-3"
      style={{ x }}>
      {visual.cards.map((card, index) =>
        <ProblemCard key={card.id} visual={visual} index={index} progress={progress} />)}
    </motion.div>
  </motion.div>
})
