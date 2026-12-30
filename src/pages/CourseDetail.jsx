import { Link, useParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import CourseArt from '../components/CourseArt.jsx'
import { classesIn, classFee, feeText } from '../data/fees.js'
import NotFound from './NotFound.jsx'
import { courseLength, courses, getCourse, tracks } from '../data/courses.js'

export default function CourseDetail() {
  const c = getCourse(useParams().id)
  if (!c) return <NotFound />
  const related = courses.filter((x) => x.track === c.track && x.id !== c.id).slice(0, 3)
  return (
    <>
      <title>{`${c.name} | AtoZlearnings Institute`}</title>
      <section className={`page-head detail ${tracks[c.track].color}`}><div className="wrap">
        <div>
        <Link to={`/courses?track=${c.track}`}>{tracks[c.track].name}</Link>
        <h1>{c.name}</h1>
        <p className="lead">{c.short}</p>
        <Link className="btn light" to={`/contact?course=${c.id}`}>Ask about this course</Link>
        </div>
        <CourseArt id={c.id} />
      </div></section>
      <section className="band"><div className="wrap split">
        <div>
          <h2>What you will learn</h2>
          <ul className="ticks">{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <dl className="facts">
          <div><dt>Who can join</dt><dd>{c.who}</dd></div>
          <div><dt>Length</dt><dd>{courseLength(c)}</dd></div>
          <div><dt>Fee</dt><dd>{feeText(c.id)
            ? (classesIn(c.id) || [0]).map((n) => <span className="fee-line" key={n}>{n ? `Class ${n}: ${classFee(n)}, all subjects` : feeText(c.id)}</span>)
            : <Link to={`/contact?course=${c.id}`}>Ask us for the current fee</Link>}</dd></div>
          <div><dt>By the end</dt><dd>{c.outcome}</dd></div>
        </dl>
      </div></section>
      <section className="band tint"><div className="wrap">
        <h2>Similar courses</h2>
        <div className="course-grid">{related.map((x) => <CourseCard key={x.id} course={x} />)}</div>
      </div></section>
    </>
  )
}
