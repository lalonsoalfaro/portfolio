import type { ComponentProps } from 'react'
import { Button as Primitive } from '@base-ui/react/button'
import { cva } from 'class-variance-authority'

const styles = cva('group inline-flex items-center justify-center gap-2 rounded-control border px-6 py-3 text-base font-medium cursor-pointer transition-all duration-200 active:scale-[0.98] disabled:opacity-60', {
  variants: {
    variant: {
      primary: 'border-transparent bg-primary text-primary-foreground hover:bg-primary-hover',
      ghost: 'border-foreground bg-transparent text-foreground hover:bg-highlight',
    },
  },
  defaultVariants: { variant: 'primary' },
})

type Variant = { variant?: 'primary' | 'ghost' }

export function Button({ variant, ...props }: ComponentProps<typeof Primitive> & Variant) {
  return <Primitive {...props} className={styles({ variant })} />
}

export function Action({ variant, href, children }: Variant & { href: string; children: React.ReactNode }) {
  const external = !href.startsWith('#')
  return <a href={href} className={styles({ variant })}
    target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
    {children}
  </a>
}
