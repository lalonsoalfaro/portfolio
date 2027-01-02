import { useSyncExternalStore } from 'react'
import { MotionConfig, useReducedMotion } from 'motion/react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { DesktopShowcase } from './DesktopShowcase'
import { StackedShowcase } from './StackedShowcase'
import type { processIntro } from './showcase.data'
import type { ShowcaseItems } from './showcase.types'

const desktop = window.matchMedia('(min-width: 1024px) and (min-height: 600px)')
function subscribe(listener: () => void) {
  desktop.addEventListener('change', listener)
  return () => desktop.removeEventListener('change', listener)
}

export function ScrollShowcase({ items, intro }: { items: ShowcaseItems; intro: typeof processIntro }) {
  const wide = useSyncExternalStore(subscribe, () => desktop.matches)
  const reduce = useReducedMotion()
  const Layout = wide && !reduce ? DesktopShowcase : StackedShowcase
  return <section id="process">
    <div className="bg-surface py-section">
      <div className="wrap"><SectionHeading {...intro} /></div>
    </div>
    <MotionConfig reducedMotion="user"><Layout items={items} /></MotionConfig>
  </section>
}
