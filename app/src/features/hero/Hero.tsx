import { ArrowUpRight, Braces, Database, PanelsTopLeft } from 'lucide-react'
import { Action } from '@/components/ui/button'
import { profile } from '@/data/profile'
import { rutaEstelar } from '@/features/projects/projects.data'
import { hero } from './hero.data'

const icons = [PanelsTopLeft, Braces, Database]

export function Hero() {
  return <section className="wrap pb-section text-center">
    <div className="mx-auto max-w-[860px] pt-12 pb-10 md:pt-16">
      <p className="mb-5 font-medium text-primary">{profile.name}</p>
      <h1 className="text-balance text-[clamp(2.8125rem,6.6vw,4.875rem)] leading-[0.99]">{hero.title}</h1>
      <p className="prose-copy mx-auto mt-6 max-w-2xl text-balance">{hero.description}</p>
      <div className="actions mt-7 justify-center">
        <Action href={hero.primaryCta.href}>{hero.primaryCta.label}</Action>
        <Action variant="ghost" href={hero.secondaryCta.href}>{hero.secondaryCta.label}<ArrowUpRight size={18} aria-hidden /></Action>
      </div>
    </div>
    <figure className="rounded-media bg-cream p-frame">
      <img className="window" fetchPriority="high" src={rutaEstelar.media.src} alt={rutaEstelar.media.alt}
        width={rutaEstelar.media.width} height={rutaEstelar.media.height} />
    </figure>
    <div id="skills" className="mx-auto mt-16 grid max-w-5xl gap-10 md:grid-cols-3">
      {hero.expertise.map(({ title, detail, stack }, i) => {
        const Icon = icons[i]
        return <div key={title}>
          <Icon aria-hidden className="mx-auto mb-3 text-sprout" size={32} />
          <h2 className="text-heading-sm">{title}</h2>
          <p className="mt-2">{stack}</p>
          <p className="mt-1 text-muted-foreground">{detail}</p>
        </div>
      })}
    </div>
  </section>
}
