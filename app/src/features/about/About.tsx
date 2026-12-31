import { SectionHeading } from '@/components/shared/SectionHeading'
import { Action } from '@/components/ui/button'
import { profile } from '@/data/profile'
import { biography } from './about.data'
import { Education } from './Education'

export function About() {
  return <section id="about" className="wrap grid items-center gap-10 py-section md:grid-cols-2 lg:gap-16">
    <figure className="rounded-media bg-cream p-frame">
      <img src={profile.portrait} width={822} height={1027} alt={profile.name}
        className="w-full rounded-media" loading="lazy" />
    </figure>
    <div>
      <SectionHeading number="03" title="Sobre mí" description={biography} />
      <Education />
      <div className="actions mt-6">
        <Action href={profile.cv}>Ver CV</Action>
        <Action variant="ghost" href={profile.linkedin}>LinkedIn</Action>
      </div>
    </div>
  </section>
}
