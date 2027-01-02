import { useEffect, useRef, useState } from 'react'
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
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const href = '#' + entry.target.id
        if (entry.isIntersecting) setActive(href)
        else setActive(current => current === href ? '' : current)
      }
    }, { rootMargin: '-140px 0px -55% 0px' })
    for (const link of navLinks) {
      const section = document.querySelector(link.href)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const desktop = matchMedia('(min-width: 48rem)')
    const close = () => setOpen(false)
    document.addEventListener('pointerdown', closeOutside)
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  return <header ref={header} className={`fixed inset-x-0 top-0 z-50 border-b text-foreground transition-all duration-300 motion-reduce:sticky ${scrolled ? 'border-foreground/12 bg-background/85 backdrop-blur-md shadow-[0_1px_12px_rgb(0_0_0/0.04)]' : 'border-transparent bg-background/60 backdrop-blur-sm'}`}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
    <a className="sr-only focus:not-sr-only" href="#main">Saltar al contenido</a>
    <nav aria-label="Principal" className="wrap relative flex h-18 items-center justify-between"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          trigger.current?.focus()
        }
      }} onClick={event => { if ((event.target as Element).closest('a')) setOpen(false) }}>
      <Brand />
      <button ref={trigger} type="button" className="rounded-control p-3 hover:bg-foreground/5 aria-expanded:bg-foreground/5 md:hidden"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}
        aria-controls="links" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <ul id="links" className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto rounded-media border bg-background/98 p-2 md:static md:mt-0 md:flex md:max-h-none md:flex-row md:overflow-visible md:border-0 md:bg-transparent md:p-0 lg:gap-2'}>
        {navLinks.map(({ name, href, icon: Icon }) => <li key={href}>
          <a href={href} aria-current={active === href ? 'location' : undefined}
            className="flex items-center gap-2 rounded-control px-3 py-3 text-sm font-medium whitespace-nowrap transition-all duration-200 hover:bg-foreground/5 aria-[current=location]:bg-foreground aria-[current=location]:text-background aria-[current=location]:shadow-xs aria-[current=location]:hover:bg-foreground lg:px-4">
            <Icon size={17} strokeWidth={1.8} aria-hidden />
            {name}
          </a>
        </li>)}
      </ul>
    </nav>
  </header>
}
