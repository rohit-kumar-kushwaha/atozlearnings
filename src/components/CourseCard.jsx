import { Link } from 'react-router-dom'
import CourseArt from './CourseArt.jsx'
import { feeText } from '../data/fees.js'
import { courseLength, tracks } from '../data/courses.js'

export default function CourseCard({ course: c }) {
  return (
    <Link to={`/courses/${c.id}`} className={`course ${tracks[c.track].color}`}>
      <span className="cover"><span>{c.code}</span><CourseArt id={c.id} /></span>
      <span className="info">
        <strong>{c.name}</strong>
        <span>{c.short}</span>
        <small>{[courseLength(c), feeText(c.id)].filter(Boolean).join(', ')}</small>
      </span>
    </Link>
  )
}
