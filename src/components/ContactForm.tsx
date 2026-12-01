import { useRef, useState, type FormEvent } from 'react'
import { Mail, Send } from 'lucide-react'

export function ContactForm() {
  const [status, setStatus] = useState<
    'idle' | 'pending' | 'error' | 'success'
  >('idle')
  const submitting = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    const body = new URLSearchParams()
    new FormData(event.currentTarget).forEach((value, key) =>
      body.append(key, String(value)),
    )
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Message was not accepted')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <div className="glass contact-form">
      {status === 'success' ? (
        <div className="form-success">
          <Mail aria-hidden="true" size={25} />
          <h3>Message received</h3>
          <p role="status">
            Thanks for reaching out. Your message was accepted.
          </p>
          <button
            type="button"
            className="button button-outline"
            onClick={() => setStatus('idle')}
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          name="contact"
          method="POST"
          action="/__forms.html"
          data-netlify="true"
          netlify-honeypot="bot-field"
          aria-busy={status === 'pending'}
          onSubmit={submit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>
              Leave this empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <fieldset disabled={status === 'pending'}>
            <legend className="sr-only">Your message</legend>
            <div>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                className="contact-input"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className="contact-input"
                placeholder="you@example.com"
              />
            </div>
            <div className="contact-wide">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                name="subject"
                required
                maxLength={150}
                className="contact-input"
                placeholder="What’s on your mind?"
              />
            </div>
            <div className="contact-wide">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                required
                maxLength={5000}
                rows={5}
                className="contact-input"
                placeholder="Your message…"
              />
            </div>
            <button
              type="submit"
              className="button button-primary contact-wide"
            >
              <Send aria-hidden="true" size={16} />
              {status === 'pending' ? 'Sending…' : 'Send message'}
            </button>
          </fieldset>
          <p role="status" className="sr-only">
            {status === 'pending' ? 'Sending your message…' : ''}
          </p>
          {status === 'error' && (
            <p className="form-alert" role="alert">
              Your message couldn’t be confirmed. Please try again or use the
              email link.
            </p>
          )}
        </form>
      )}
    </div>
  )
}
