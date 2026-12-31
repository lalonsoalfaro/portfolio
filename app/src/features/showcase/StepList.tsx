import { StepCopy } from './StepCopy'
import type { ShowcaseItems } from './showcase.types'

export function StepList({ items, activeStep }: { items: ShowcaseItems; activeStep: number }) {
  return <ol>
    {items.map((item, index) => <li key={item.id} id={item.id}
      aria-current={index === activeStep ? 'step' : undefined}
      className="flex min-h-[100svh] items-center opacity-30 transition-opacity duration-300 focus-within:opacity-100 focus-within:duration-0 aria-[current=step]:opacity-100">
      <StepCopy item={item} />
    </li>)}
  </ol>
}
