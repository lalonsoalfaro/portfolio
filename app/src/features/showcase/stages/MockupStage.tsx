import { motion, useTransform } from 'motion/react'
import { mockup, E_IO, E_OUT, lin, hide, show, type StageProps } from '../choreography'
import { memo } from 'react'
import { ShieldCheck } from 'lucide-react'
import { ShowcaseMedia } from '../media/ShowcaseMedia'
import type { MockupItem } from '../showcase.types'

export const MockupStage = memo(function MockupStage({ visual }: { visual: MockupItem['visual'] }) {
  return <div>
    <div className="mr-4 overflow-hidden rounded-control">
      <ShowcaseMedia media={visual.content} />
    </div>
    <div className="relative -mt-4 ml-auto flex max-w-72 gap-3 rounded-control bg-background p-4 shadow-md">
      <ShieldCheck className="shrink-0 text-[#6c63ff]" aria-hidden />
      <div><strong className="font-medium">{visual.notification.title}</strong>
        <p className="text-muted-foreground">{visual.notification.body}</p>
      </div>
    </div>
  </div>
})

export const AnimatedMockup = memo(function AnimatedMockup({ visual, progress }: StageProps<MockupItem['visual']>) {
  const x = useTransform(progress, mockup.center, mockup.x, { ease: [E_OUT, E_IO] })
  const opacity = useTransform(progress, [...mockup.enter, ...mockup.exit], [...show, ...hide], { ease: [E_OUT, lin, E_IO] })
  const scale = useTransform(progress, [...mockup.enter, ...mockup.exit], [...mockup.scale, ...mockup.exitScale], { ease: [E_OUT, lin, E_IO] })
  const scroll = useTransform(progress, mockup.scroll, mockup.scrollY(visual.scrollRatio), { ease: lin })
  const notify = useTransform(progress, mockup.notify, show, { ease: E_OUT })
  const zoom = useTransform(progress, mockup.notify, mockup.notifyScale, { ease: E_OUT })
  const y = useTransform(progress, mockup.parallax, mockup.y, { ease: lin })
  const media = visual.content
  const aspectRatio = media.type === 'image' ? media.width / (media.height * (1 - visual.scrollRatio)) : undefined

  return <motion.div className="absolute inset-0 z-30 flex flex-col justify-center p-frame"
    style={{ x, opacity, scale }}>
    <div className="mx-auto w-[92%] overflow-hidden rounded-control border bg-background shadow-md" style={{ aspectRatio }}>
      <motion.div style={{ y: scroll }}>
        <ShowcaseMedia media={media} framed={false} />
      </motion.div>
    </div>
    <motion.div className="relative z-40 -mt-3 ml-auto flex max-w-72 gap-3 rounded-control bg-background p-4 shadow-md"
      style={{ opacity: notify, scale: zoom, y }}>
      <ShieldCheck className="shrink-0 text-[#6c63ff]" />
      <div><strong className="font-medium">{visual.notification.title}</strong>
        <p className="text-muted-foreground">{visual.notification.body}</p>
      </div>
    </motion.div>
  </motion.div>
})
