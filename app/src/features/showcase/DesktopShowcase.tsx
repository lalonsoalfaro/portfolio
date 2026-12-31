import { useEffect, useRef, useState } from 'react'
import { useInView, useMotionValueEvent, useScroll, useSpring } from 'motion/react'
import { stepAt, spring } from './choreography'
import { StepList } from './StepList'
import { StickyStage } from './StickyStage'
import type { ShowcaseItems } from './showcase.types'

export function DesktopShowcase({ items }: { items: ShowcaseItems }) {
  const ref = useRef<HTMLElement>(null)
  const near = useInView(ref, { margin: '200px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start center', 'end center'] })
  const progress = useSpring(scrollYProgress, spring)
  const [activeStep, setActiveStep] = useState(0)
  const stepRef = useRef(0)

  function syncStep(value: number) {
    const next = stepAt(value)
    if (next !== stepRef.current) {
      stepRef.current = next
      setActiveStep(next)
    }
  }

  useMotionValueEvent(scrollYProgress, 'change', syncStep)
  useEffect(() => {
    const initial = scrollYProgress.get()
    syncStep(initial)
    progress.jump(initial)
  }, [progress, scrollYProgress])

  return <section ref={ref} className="wrap grid grid-cols-2 gap-16">
    <StepList items={items} activeStep={activeStep} />
    <StickyStage items={items} progress={progress} near={near} />
  </section>
}
