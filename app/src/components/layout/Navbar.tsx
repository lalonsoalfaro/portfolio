import { useRef, useState } from 'react'
import { CodeXml, Menu, X } from 'lucide-react'
import { navLinks } from '@/data/navigation'
import { profile } from '@/data/profile'

export function Brand() {
  return <a href="#home" className="inline-flex items-center gap-1 text-2xl font-semibold tracking-display">
    <CodeXml className="text-primary" strokeWidth={2.5} aria-hidden />{profile.brand}
  </a>
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  return <header id="home" className="wrap">
    <a className="sr-only focus:not-sr-only" href="#main">Saltar al contenido</a>
    <nav aria-label="Principal" className="flex flex-wrap items-center justify-between py-5"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          trigger.current?.focus()
        }
      }} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false) }}>
      <Brand />
      <button ref={trigger} type="button" className="rounded-control p-3 md:hidden"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}
        aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <ul id="links" className={(open ? 'flex' : 'hidden') + ' w-full flex-col gap-2 md:flex md:w-auto md:flex-row md:gap-4'}>
        {navLinks.map(link => <li key={link.href}>
          <a className="block rounded-control px-4 py-3 text-sm font-medium hover:bg-mint" href={link.href}>{link.name}</a>
        </li>)}
      </ul>
    </nav>
  </header>
}
