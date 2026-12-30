import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import ContactDetails from './ContactDetails.jsx'
import { courses, tracks } from '../data/courses.js'
import { lines } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Logo light size={60} />
          <p className="slogan">{lines.slogan}</p>
          <p>School tuition, computer courses and programming under one roof.</p>
          <ContactDetails />
        </div>
        {Object.entries(tracks).map(([key, t]) => (
          <nav key={key} aria-label={t.name}>
            <h2>{t.name}</h2>
            {courses.filter((c) => c.track === key).map((c) => <Link key={c.id} to={`/courses/${c.id}`}>{c.code === 'DS' ? 'Data structures' : c.code}</Link>)}
          </nav>
        ))}
      </div>
      <p className="wrap copy">© {new Date().getFullYear()} AtoZlearnings Institute</p>
    </footer>
  )
}
