import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { courses, getCourse, tracks } from '../data/courses.js'
import { site } from '../data/site.js'

export default function EnquiryForm() {
  const [params] = useSearchParams()
  const wanted = getCourse(params.get('course'))
  const [form, setForm] = useState({ name: '', phone: '', course: wanted?.id || '', message: '' })
  const [errors, setErrors] = useState({})
  const [ready, setReady] = useState('')
  const [copied, setCopied] = useState(false)

  const set = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setReady('')
  }

  function submit(e) {
    e.preventDefault()
    const found = {}
    if (!form.name.trim()) found.name = 'Enter your name.'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) found.phone = 'Enter a phone number with at least 10 digits.'
    if (!form.course) found.course = 'Choose a course.'
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return document.getElementById(`enq-${first}`).focus()

    const c = getCourse(form.course)
    const text = [`Hello ${site.name}, I would like to know about ${c.name} (${c.code}).`, `Name: ${form.name.trim()}`, `Phone: ${form.phone.trim()}`, form.message.trim()].filter(Boolean).join('\n')
    setReady(text)
    setCopied(false)
    const q = encodeURIComponent(text)
    if (site.whatsapp) window.open(`https://wa.me/${site.whatsapp}?text=${q}`, '_blank', 'noopener')
    else if (site.email) window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Course enquiry')}&body=${q}`
  }

  async function copy() {
    try { await navigator.clipboard.writeText(ready); setCopied(true) } catch { setCopied(false) }
  }

  const field = (name) => ({ id: `enq-${name}`, name, value: form[name], onChange: set, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `err-${name}` : undefined })
  const error = (name) => errors[name] && <span className="error" id={`err-${name}`}>{errors[name]}</span>

  return (
    <form className="enquiry" onSubmit={submit} noValidate>
      <label htmlFor="enq-name">Your name<input {...field('name')} autoComplete="name" />{error('name')}</label>
      <label htmlFor="enq-phone">Phone number<input {...field('phone')} type="tel" autoComplete="tel" />{error('phone')}</label>
      <label htmlFor="enq-course">Course
        <select {...field('course')}>
          <option value="">Choose a course</option>
          {Object.entries(tracks).map(([key, t]) => (
            <optgroup key={key} label={t.name}>
              {courses.filter((c) => c.track === key).map((c) => <option key={c.id} value={c.id}>{c.code}: {c.name}</option>)}
            </optgroup>
          ))}
        </select>{error('course')}
      </label>
      <label htmlFor="enq-message">Your question (optional)<textarea {...field('message')} rows="3" /></label>
      <button className="btn">{site.whatsapp ? 'Send on WhatsApp' : site.email ? 'Send by email' : 'Prepare my message'}</button>
      <div role="status">
        {ready && (
          <div className="ready">
            <strong>{site.whatsapp || site.email ? 'Your message is ready. Press send in the app that opened.' : 'Your message is ready. Copy it and share it with the institute.'}</strong>
            <pre>{ready}</pre>
            <button type="button" className="btn small" onClick={copy}>{copied ? 'Copied' : 'Copy message'}</button>
          </div>
        )}
      </div>
    </form>
  )
}
