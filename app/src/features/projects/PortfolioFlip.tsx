import { useState } from 'react'
import { RotateCw } from 'lucide-react'
import { TechnologyLabel } from './TechnologyLabel'

const question = '¿Con qué tecnologías está hecha esta página?'
const face = 'col-start-1 row-start-1 flex flex-wrap items-center justify-center gap-4 rounded-2xl border bg-background p-6 backface-hidden'

export function PortfolioFlip() {
  const [flipped, setFlipped] = useState(false)
  return <button type="button" aria-expanded={flipped}
    aria-label={flipped ? 'TypeScript, React y Tailwind CSS. Volver a la pregunta' : question}
    onPointerEnter={e => { if (e.pointerType === 'mouse') setFlipped(true) }}
    onPointerLeave={e => { if (e.pointerType === 'mouse') setFlipped(false) }}
    onClick={() => setFlipped(value => !value)}
    className="mx-auto w-full max-w-2xl cursor-pointer rounded-2xl perspective-[1000px]">
    <span aria-hidden className="grid min-h-32 transform-3d motion-safe:transition-transform motion-safe:duration-500"
      style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}>
      <span className={face + ' text-subheading font-medium'}>
        {question}<RotateCw size={18} />
      </span>
      <span className={face + ' rotate-y-180 font-medium'}>
        {(['TypeScript', 'React', 'Tailwind CSS'] as const).map(name =>
          <TechnologyLabel key={name} name={name} size={24} />)}
      </span>
    </span>
  </button>
}
