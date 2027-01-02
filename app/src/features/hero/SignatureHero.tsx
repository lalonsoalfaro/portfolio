import { useId, useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { profile } from '@/data/profile'

const words = profile.name.split(' ')
const nameStyle = 'mx-auto flex flex-col items-center justify-center font-sans font-medium tracking-display leading-[1.05] text-[clamp(1.5rem,11vw,4.875rem)] md:flex-row md:gap-[0.25em] md:text-[clamp(2rem,6.6vw,4.875rem)]'

function NamePart({ text, interval, progress }: {
  text: string
  interval: number[]
  progress: MotionValue<number>
}) {
  const id = useId()
  const strokeDashoffset = useTransform(progress, interval, [1, 0])
  return <span className="relative whitespace-nowrap">
    <svg aria-hidden="true" className="absolute size-0">
      <mask id={id} maskContentUnits="objectBoundingBox" maskUnits="objectBoundingBox"
        x="0" y="0" width="1" height="1">
        <motion.g style={{ strokeDashoffset }}>
          <path d="M0 .5 H1" pathLength="1" strokeDasharray="1 1" stroke="white" strokeWidth="1" />
        </motion.g>
      </mask>
    </svg>
    <span className="opacity-15">{text}</span>
    <span aria-hidden="true" className="absolute inset-0" style={{ mask: 'url(#' + id + ')' }}>{text}</span>
  </span>
}

function ScrollSignature() {
  const target = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target, offset: ['start start', 'end end'] })
  const ink = useTransform(scrollYProgress, [0, 0.68], [0.17, 1])
  const opacity = useTransform(scrollYProgress, [0.78, 0.98], [1, 0])
  const scale = useTransform(scrollYProgress, [0.78, 0.98], [1, 0.93])

  return <div ref={target} className="relative -mb-[40svh] h-[250svh]">
    <div className="sticky top-0 grid h-dvh place-items-center">
      <p className="sr-only">{profile.name}</p>
      <motion.div aria-hidden="true" className={nameStyle} style={{ opacity, scale }}>
        <NamePart text={words.slice(0, 2).join(' ')} interval={[0, 0.46]} progress={ink} />
        <NamePart text={words.slice(2).join(' ')} interval={[0.46, 1]} progress={ink} />
      </motion.div>
    </div>
    <a href="#presentation" className="absolute top-[74svh] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-control px-4 py-3 text-sm font-medium whitespace-nowrap">
      Saltar a la presentación <ArrowDown size={16} aria-hidden />
    </a>
  </div>
}

export function SignatureHero() {
  const reduce = useReducedMotion()
  return reduce
    ? <p className="pt-10 text-heading-sm font-medium">{profile.name}</p>
    : <ScrollSignature />
}
