import { previewFor } from '../showcase.data'
import { motion, useTransform } from 'motion/react'
import { split, E_IO, E_OUT, lin, hide, show, type StageProps } from '../choreography'
import { memo } from 'react'
import { ShowcaseMedia } from '../media/ShowcaseMedia'
import type { SplitUiItem } from '../showcase.types'

export const SplitUiStage = memo(function SplitUiStage({ visual, stacked }: {
  visual: SplitUiItem['visual']; stacked: boolean
}) {
  return <div className={stacked ? 'grid gap-6' : 'grid grid-cols-2 gap-3'}>
    {[visual.left, visual.right].map((media, i) => <figure key={media.alt}>
      <ShowcaseMedia media={media} />
      <figcaption className="mx-auto mt-3 w-fit rounded-control bg-background px-3 py-2 text-center text-sm">
        {visual.controls[i]}
      </figcaption>
    </figure>)}
  </div>
})

export const AnimatedSplit = memo(function AnimatedSplit({ visual, progress }: StageProps<SplitUiItem['visual']>) {
  const opacity = useTransform(progress, [...split.enter, ...split.exit], [...show, ...hide], { ease: [E_OUT, lin, lin] })
  const clipPath = useTransform(progress, split.enter, split.reveal, { ease: E_OUT })
  const x = useTransform(progress, split.aside, split.x, { ease: E_IO })
  const scale = useTransform(progress, split.aside, split.scale, { ease: E_IO })
  const controls = useTransform(progress, [...split.controls, ...split.hideControls], [...show, ...hide], { ease: [E_OUT, lin, lin] })
  const y = useTransform(progress, split.controls, split.controlsY, { ease: E_OUT })
  return <motion.div className="absolute inset-0 z-20 grid content-center gap-4 p-frame"
    style={{ opacity, clipPath, x, scale }}>
    <div className="grid grid-cols-2 items-center gap-2 rounded-control bg-background p-2">
      <ShowcaseMedia media={previewFor(visual.left)} />
      <ShowcaseMedia media={previewFor(visual.right)} />
    </div>
    <motion.div className="relative z-[25] flex justify-center gap-2 text-center text-sm"
      style={{ opacity: controls, y }}>
      {visual.controls.map(label => <span key={label} className="rounded-control bg-background px-3 py-2">{label}</span>)}
    </motion.div>
  </motion.div>
})
