import { useRef, useState } from 'react'
import { useLanguage } from '../i18n.jsx'

// Set in react-app/.env, see .env.example. Enquiries are delivered to the email the
// Web3Forms key was created with. Vite inlines VITE_* values into the built files, so
// this key is readable in the bundle: keep it restricted to your domain in the
// Web3Forms dashboard rather than treating it as a secret.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
const ENDPOINT = 'https://api.web3forms.com/submit'

const MESSAGES = {
  wait: { en: 'Sending your message…', ar: 'جارٍ إرسال رسالتكم…' },
  ok: {
    en: 'Thank you! Your message has been sent. We will reply shortly.',
    ar: 'شكراً لكم! تم إرسال رسالتكم وسنرد عليكم قريباً.'
  },
  err: {
    en: 'Sorry, we could not send your message. Please call +966 59 076 7595 or email info@orjuwanz.com.',
    ar: 'عذراً، تعذّر إرسال رسالتكم. يرجى الاتصال على ‎+966 59 076 7595‎ أو مراسلتنا على info@orjuwanz.com.'
  }
}

const PinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#082146" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
)

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#082146">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
)

const MailIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#082146" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)

export default function Contact() {
  const { arabic, t } = useLanguage()
  const formRef = useRef(null)
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    if (!ACCESS_KEY) {
      console.warn('VITE_WEB3FORMS_ACCESS_KEY is not set, so the contact form cannot send.')
      setStatus('err')
      return
    }
    setSending(true)
    setStatus('wait')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(formRef.current)))
      })
      const data = await res.json()
      if (res.ok && data.success) {
        formRef.current.reset()
        setStatus('ok')
      } else {
        console.warn('Contact form rejected:', res.status, data.message)
        setStatus('err')
      }
    } catch (err) {
      console.warn('Contact form request failed:', err)
      setStatus('err')
    }
    setSending(false)
  }

  return (
    <section className="grey" id="contact">
      <div className="container">
        <div className="head">
          <span className="sub section-label">{t('Contact Us')}</span>
          <h2 className="title">{t('We are available here')}</h2>
        </div>
        <div className="contact">
          <div className="cinfo">
            <h3>{t('Get in touch')}</h3>
            <p>{t('Tell us what you need and we will reply with a quote.')}</p>

            <div className="row">
              <span className="ci">
                <PinIcon />
              </span>
              <div>
                <h4>{t('Address')}</h4>
                <p>
                  {t('EDJC8593, 1st Floor, 8593 Al Khazzan St,')}
                  <br />
                  {t('Dammam 32242–3513, Saudi Arabia')}
                </p>
              </div>
            </div>

            <div className="row">
              <span className="ci">
                <PhoneIcon />
              </span>
              <div>
                <h4>{t('Phone')}</h4>
                <p>
                  <a href="tel:+966590767595">+966 59 076 7595</a>
                </p>
              </div>
            </div>

            <div className="row">
              <span className="ci">
                <MailIcon />
              </span>
              <div>
                <h4>{t('Email')}</h4>
                <p>
                  <a href="mailto:info@orjuwanz.com">info@orjuwanz.com</a>
                </p>
                <p>
                  {t('Direct:')} <a href="mailto:thiru@orjuwanz.com">thiru@orjuwanz.com</a>
                </p>
              </div>
            </div>
          </div>

          <div className="cform">
            <form ref={formRef} id="cf" action={ENDPOINT} method="POST" onSubmit={submit}>
              <input type="hidden" name="access_key" value={ACCESS_KEY} />
              <input type="hidden" name="from_name" value="Orjuwan Website" />
              <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="two">
                <div>
                  <label htmlFor="n">{t('Your Name *')}</label>
                  <input id="n" name="name" autoComplete="name" required />
                </div>
                <div>
                  <label htmlFor="e">{t('Your Email *')}</label>
                  <input id="e" name="email" type="email" autoComplete="email" required />
                </div>
              </div>

              <div className="two">
                <div>
                  <label htmlFor="s">{t('Your Subject *')}</label>
                  <input id="s" name="subject" autoComplete="off" required />
                </div>
                <div>
                  <label htmlFor="p">{t('Contact Number')}</label>
                  <input id="p" name="phone" type="tel" inputMode="tel" autoComplete="tel" />
                </div>
              </div>

              <div>
                <label htmlFor="m">{t('Message *')}</label>
                <textarea id="m" name="message" rows={5} required />
              </div>

              <div>
                <button className="btn navy" type="submit" disabled={sending}>
                  {t('Send Message')}
                </button>
              </div>

              <p
                id="cf-status"
                className={status ? `form-status ${status}` : 'form-status'}
                role="status"
                aria-live="polite"
                hidden={!status}
              >
                {status ? MESSAGES[status][arabic ? 'ar' : 'en'] : ''}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
