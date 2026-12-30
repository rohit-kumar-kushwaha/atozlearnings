import { useState } from 'react'
import { Link } from 'react-router-dom'
import { classFee } from '../data/fees.js'
import CourseArt from './CourseArt.jsx'
import { courseForClass } from '../data/courses.js'

export default function ClassPicker() {
  const [n, setN] = useState(5)
  const c = courseForClass(n)
  return (
    <div className="picker">
      <div className="class-row" role="group" aria-label="Choose a class">
        {Array.from({ length: 10 }, (_, i) => i + 1).map((k) => (
          <button key={k} aria-pressed={k === n} aria-label={`Class ${k}`} onClick={() => setN(k)}>{k}</button>
        ))}
      </div>
      <div className="picked" aria-live="polite">
        <CourseArt id={c.id} />
        <div>
          <h3>Class {n}</h3>
          <p>{c.short}</p>
          {classFee(n) && <p className="fee">{classFee(n)}, all subjects</p>}
          <Link className="btn light" to={`/contact?course=${c.id}`}>Ask about class {n}</Link>
        </div>
        <ul className="ticks">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </div>
  )
}
