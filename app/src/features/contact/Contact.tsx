import { useState } from 'react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
import { profile } from '@/data/profile'
import { contact } from './contact.data'

export function Contact() {
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('')
    setSending(true)
    try {
      const response = await fetch(contact.endpoint, {
        method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus('Mensaje enviado. ¡Gracias por escribirme!')
    } catch {
      setStatus('No se pudo enviar el mensaje. Intenta de nuevo o usa el correo de arriba.')
    } finally {
      setSending(false)
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Correo copiado.')
    } catch {
      setStatus('Selecciona la dirección de arriba para copiarla manualmente.')
    }
  }

  return <section id="contact" className="bg-cream py-section">
    <div className="wrap text-center">
      <SectionHeading number="04" title={contact.title} description={contact.description} />
      <a href={'mailto:' + profile.email} className="mt-4 inline-block break-all underline underline-offset-4">{profile.email}</a>
      <form action={contact.endpoint} method="post" onSubmit={submit}
        className="mx-auto mt-10 grid max-w-2xl gap-5 text-left sm:grid-cols-2">
        <input type="hidden" name="_subject" value={contact.subject} />
        <label>Nombre<input name="name" autoComplete="name" required /></label>
        <label>Correo electrónico<input type="email" name="email" autoComplete="email" required /></label>
        <label className="sm:col-span-2">Mensaje<textarea name="message" rows={5} required /></label>
        <div className="actions justify-center sm:col-span-2">
          <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mensaje'}</Button>
          <Button type="button" variant="ghost" onClick={copy}>Copiar correo</Button>
        </div>
        <p role="status" className="text-center sm:col-span-2">{status}</p>
      </form>
    </div>
  </section>
}
