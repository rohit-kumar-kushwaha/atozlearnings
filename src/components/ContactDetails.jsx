import { site } from '../data/site.js'

export default function ContactDetails() {
  const { phone, whatsapp, email, address, hours } = site
  const empty = !phone && !whatsapp && !email && !address
  // This reminder appears only while developing, never on the published site.
  if (empty) return import.meta.env.DEV ? <p className="dev-note">Only you see this: add your phone, WhatsApp and address in src/data/site.js.</p> : null
  return (
    <address>
      {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>}
      {whatsapp && <a href={`https://wa.me/${whatsapp}`}>Chat on WhatsApp</a>}
      {email && <a href={`mailto:${email}`}>{email}</a>}
      {address && <span>{address}</span>}
      {hours && <span>{hours}</span>}
    </address>
  )
}
