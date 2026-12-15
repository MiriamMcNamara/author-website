import { useEffect, useRef, useState } from 'react'
import styles from './Contact.module.css'
import { Bubbles, WaveDivider } from './Water'

// To enable this form:
// 1. Create a free account at https://formspree.io using mimiwritesbooks@icloud.com
// 2. Create a new form and copy the form ID (looks like "xabc1234")
// 3. Replace "YOUR_FORM_ID" below with your actual ID
const FORMSPREE_ID = 'xreddoav'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Field = 'name' | 'email' | 'message'
type Errors = Partial<Record<Field, string>>

const EMAIL = 'mimiwritesbooks@icloud.com'

function validate(form: HTMLFormElement): Errors {
  const errors: Errors = {}
  const get = (name: Field) => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement
  if (!get('name').value.trim()) errors.name = 'Please add your name.'
  const email = get('email')
  if (!email.value.trim()) errors.email = 'Please add your email so I can reply.'
  else if (email.validity.typeMismatch) errors.email = 'That email address looks incomplete. Check for an @ and a domain.'
  if (!get('message').value.trim()) errors.message = 'Please write a message.'
  return errors
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

  // Clear a field's message as soon as the visitor fixes it.
  const handleInput = (e: React.FormEvent<HTMLFormElement>) => {
    const name = (e.target as HTMLInputElement).name as Field
    if (errors[name] && !validate(e.currentTarget)[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const found = validate(form)
    setErrors(found)
    const first = (Object.keys(found) as Field[])[0]
    if (first) {
      setStatus('idle')
      ;(form.elements.namedItem(first) as HTMLElement).focus()
      return
    }
    const data = new FormData(form)

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
    <WaveDivider back="#3a84b4" front="#10324f" seed={2} />
    <section className={styles.section} id="contact">
      <Bubbles count={10} variant="dark" duration={[14, 16]} seed={7} className={styles.bubbles} />
      <div className="container">
        <div className={styles.inner}>
          <h2 className={`section-heading ${styles.heading} reveal`}>Get in touch</h2>
          <p className={`${styles.subtext} reveal`}>
            Whether you're a reader, a fellow author, an agent or editor, or you'd like
            to get in touch about something else: I'd love to hear from you!
          </p>

          {status === 'sent' ? (
            <div className={styles.successMessage} role="status" tabIndex={-1} ref={successRef}>
              <p>Thank you for your message — I'll be in touch soon.</p>
            </div>
          ) : (
            <form className={`${styles.form} reveal`} onSubmit={handleSubmit} onInput={handleInput} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    autoComplete="name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    disabled={status === 'sending'}
                  />
                  {errors.name && <p id="name-error" className={styles.fieldError}>{errors.name}</p>}
                </div>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    disabled={status === 'sending'}
                  />
                  {errors.email && <p id="email-error" className={styles.fieldError}>{errors.email}</p>}
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  name="message"
                  rows={6}
                  required
                  placeholder="What's on your mind?"
                  disabled={status === 'sending'}
                />
                {errors.message && <p id="message-error" className={styles.fieldError}>{errors.message}</p>}
              </div>

              {status === 'error' && (
                <p className={styles.errorMessage} role="alert">
                  Your message didn't send. Please try again in a moment, or email me
                  directly at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
                </p>
              )}

              <button
                type="submit"
                className={`btn-pill ${styles.submit}`}
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}

          <p className={styles.direct}>
            Prefer email? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      </div>
    </section>
    </>
  )
}
