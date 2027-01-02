import { useState } from 'react'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { Button } from '@/components/ui/button'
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
      setStatus('No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.')
    } finally {
      setSending(false)
    }
  }

  return <section id="contact" className="bg-surface bg-dot-grid py-section">
    <div className="wrap text-center">
      <SectionHeading number="04" title={contact.title} description={contact.description} />
      <form action={contact.endpoint} method="post" onSubmit={submit}
        className="mx-auto mt-10 grid max-w-2xl gap-5 text-left sm:grid-cols-2">
        <input type="hidden" name="_subject" value={contact.subject} />
        <label>Nombre<input name="name" autoComplete="name" required /></label>
        <label>Correo electrónico<input type="email" name="email" autoComplete="email" required /></label>
        <label className="sm:col-span-2">Mensaje<textarea name="message" rows={5} required /></label>
        <div className="flex justify-center sm:col-span-2">
          <Button type="submit" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mensaje'}</Button>
        </div>
        <p role="status" className="text-center sm:col-span-2">{status}</p>
      </form>
    </div>
  </section>
}
