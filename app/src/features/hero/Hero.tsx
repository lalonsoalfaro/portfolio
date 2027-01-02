import { ArrowUpRight, Braces, Database, Layers3, PanelsTopLeft } from 'lucide-react'
import { Action } from '@/components/ui/button'
import { SignatureHero } from './SignatureHero'
import { TechStack } from './TechStack'
import { hero } from './hero.data'

const icons = [PanelsTopLeft, Braces, Database, Layers3]

export function Hero() {
  return <section className="bg-background bg-dot-grid text-center text-foreground">
    <SignatureHero />
    <div id="presentation" className="wrap relative pb-section">
      <div className="mx-auto max-w-[960px] pt-12 pb-10 md:pt-16">
        <h1 className="mx-auto max-w-[860px] text-balance text-[clamp(2.8125rem,6.6vw,4.875rem)] leading-[0.99]">{hero.title}</h1>
        <p className="prose-copy mx-auto mt-6 max-w-none text-balance leading-relaxed md:mt-9">{hero.description}</p>
        <div className="actions mt-8 justify-center md:mt-10">
          <Action href={hero.primaryCta.href}>{hero.primaryCta.label}</Action>
          <Action variant="ghost" href={hero.secondaryCta.href}>{hero.secondaryCta.label}<ArrowUpRight size={18} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Action>
        </div>
      </div>
      <TechStack />
      <div id="skills" className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
        {hero.expertise.map(({ title, detail }, i) => {
          const Icon = icons[i]
          return <div key={title} className="rounded-control border border-foreground/8 bg-background/80 p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-xs">
            <Icon aria-hidden className="mx-auto mb-3 text-primary" size={32} />
            <h2 className="text-subheading sm:text-heading-sm">{title}</h2>
            <p className="mt-1 text-muted-foreground">{detail}</p>
          </div>
        })}
      </div>
    </div>
  </section>
}
