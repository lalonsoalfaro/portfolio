import { Brand } from './Navbar'
import { navLinks } from '@/data/navigation'
import { profile } from '@/data/profile'

export function Footer() {
  return <footer className="wrap grid grid-cols-2 gap-8 py-16 text-sm sm:grid-cols-[2fr_1fr_1fr]">
    <div className="col-span-2 sm:col-span-1">
      <Brand />
      <p className="mt-4 text-muted-foreground">© {new Date().getFullYear()} {profile.name}</p>
    </div>
    <nav aria-label="Pie de página" className="grid gap-3">
      {navLinks.map(link => <a key={link.href} href={link.href}>{link.name}</a>)}
    </nav>
    <div className="flex flex-col gap-3">
      <a href={profile.github} rel="noopener noreferrer" target="_blank">GitHub ↗</a>
      <a href={profile.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn ↗</a>
      <a href={profile.cv} rel="noopener noreferrer" target="_blank">CV en PDF ↗</a>
    </div>
  </footer>
}
