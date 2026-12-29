import { useState } from 'react'
import Chip from './Chip'

import { CONTACT_EMAIL, FORMSPREE_URL } from '../config'

const projectTypes = ['New website', 'Redesign', 'E-commerce', 'Landing page', 'Not sure yet']
const timelines = ['ASAP', '1–2 weeks', '2–4 weeks', '4–8 weeks', 'No rush']
const priorities = ['Looking great', 'Getting found on Google', 'More enquiries or bookings', 'Selling online', 'Easy to update myself', 'Not sure yet']

function Label({ children, required, htmlFor }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink mb-1.5">
      {children}
      {required && <span className="ml-0.5 text-danger">*</span>}
    </label>
  )
}

function FieldError({ id, msg }) {
  if (!msg) return null
  return <p id={id} role="alert" className="mt-1 text-sm text-danger">{msg}</p>
}

function SuccessCard({ name }) {
  return (
    <div className="bg-surface rounded-card p-10 text-center border border-border shadow-card">
      <div className="tick-badge mx-auto mb-5 flex items-center justify-center rounded-full w-[52px] h-[52px] bg-accent-tint">
        <svg className="tick-draw text-accent" aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13" cy="13" r="11" />
          <polyline points="8 13 11.5 16.5 18 10" />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-ink">Thanks, {name}!</h3>
      <p className="text-muted mt-3" style={{ lineHeight: 1.6 }}>
        Got it. I'll be in touch as soon as possible.
      </p>
      <p className="text-muted mt-2" style={{ fontSize: 13 }}>
        Or email me directly at{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline">
          {CONTACT_EMAIL}
        </a>
      </p>
    </div>
  )
}

export default function IntakeForm() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    projectType: '', timeline: '', priorities: [], description: '',
    _gotcha: '', // spam trap: real people never see or fill this
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))
  const setChip = (key) => (val) => setForm(f => ({ ...f, [key]: f[key] === val ? '' : val }))
  const toggleChip = (key) => (val) => setForm(f => ({
    ...f,
    [key]: f[key].includes(val) ? f[key].filter(v => v !== val) : [...f[key], val],
  }))

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email.'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})
    setSubmitting(true)
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `New enquiry from ${form.name}`, form_type: 'contact', ...form, priorities: form.priorities.join(', ') }),
      })
      if (res.ok) setSubmitted(true)
      else setSubmitError(true)
    } catch {
      setSubmitError(true)
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) return <SuccessCard name={form.name.split(' ')[0]} />

  const inputCls = (key) =>
    `w-full rounded-lg border px-4 py-2.5 text-sm text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors bg-surface ${errors[key] ? 'border-red-400' : 'border-border'}`

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">

      {/* Spam trap, hidden from people. Formspree discards anything that fills it in. */}
      <input type="text" name="_gotcha" value={form._gotcha} onChange={set('_gotcha')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {/* Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <Label required htmlFor="contact-name">Your name</Label>
          <input id="contact-name" type="text" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} value={form.name} onChange={set('name')} placeholder="Jane Murphy" className={inputCls('name')} />
          <FieldError id="contact-name-error" msg={errors.name} />
        </div>
        <div>
          <Label required htmlFor="contact-email">Email address</Label>
          <input id="contact-email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} value={form.email} onChange={set('email')} placeholder="jane@example.com" className={inputCls('email')} />
          <FieldError id="contact-email-error" msg={errors.email} />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="contact-phone">Phone number <span className="text-muted font-normal" style={{ fontSize: 12 }}>(optional)</span></Label>
          <input id="contact-phone" type="tel" autoComplete="tel" value={form.phone} onChange={set('phone')} placeholder="+353 87 000 0000" className={inputCls('phone')} />
        </div>
      </div>

      <hr className="border-border" />

      {/* Project type */}
      <div>
        <Label>What kind of project is it?</Label>
        <div className="flex flex-wrap gap-2 mt-1">
          {projectTypes.map(t => (
            <Chip key={t} label={t} active={form.projectType === t} onClick={() => setChip('projectType')(t)} />
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div>
        <Label>When do you need it?</Label>
        <div className="flex flex-wrap gap-2 mt-1">
          {timelines.map(t => (
            <Chip key={t} label={t} active={form.timeline === t} onClick={() => setChip('timeline')(t)} />
          ))}
        </div>
      </div>

      {/* Priorities */}
      <div>
        <Label>What matters most to you? <span className="text-muted font-normal" style={{ fontSize: 12 }}>(pick any)</span></Label>
        <div className="flex flex-wrap gap-2 mt-1">
          {priorities.map(p => (
            <Chip key={p} label={p} active={form.priorities.includes(p)} onClick={() => toggleChip('priorities')(p)} />
          ))}
        </div>
      </div>

      <hr className="border-border" />

      {/* Description */}
      <div>
        <Label htmlFor="contact-description">Tell me what you're after</Label>
        <textarea
          id="contact-description"
          rows={3}
          value={form.description}
          onChange={set('description')}
          placeholder="A sentence or two about your business and what you need. No need for detail here, we'll cover everything in a call."
          className="w-full rounded-lg border border-border px-4 py-2.5 text-sm text-ink placeholder-muted focus:outline-none focus:border-accent transition-colors bg-surface resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="bg-accent hover:bg-accent-hover text-warm font-semibold rounded-lg px-6 py-2.5 text-sm transition-colors w-full sm:w-auto disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send my enquiry →'}
      </button>
      <p className="mt-3 text-xs text-muted">
        I'll only use your details to reply about your project. See the{' '}
        <a href="/privacy" className="underline hover:text-ink">privacy policy</a>.
      </p>

      {submitError && (
        <p className="mt-2 text-sm text-danger">
          Something went wrong. Please email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a> directly.
        </p>
      )}
    </form>
  )
}
