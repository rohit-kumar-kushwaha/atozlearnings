import { useSearchParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import { courses, tracks } from '../data/courses.js'

export default function Courses() {
  const [params, setParams] = useSearchParams()
  const track = tracks[params.get('track')] ? params.get('track') : 'all'
  const q = params.get('q') || ''
  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value && value !== 'all') next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const shown = courses.filter((c) => {
    const text = [c.code, c.name, c.short, c.who, ...c.topics].join(' ').toLowerCase()
    return (track === 'all' || c.track === track) && words.every((w) => text.includes(w))
  })
  return (
    <>
      <title>Courses | AtoZlearnings Institute</title>
      <section className="page-head"><div className="wrap">
        <h1>All courses</h1>
        <div className="filters">
          <label htmlFor="course-search">Search
            <input id="course-search" type="search" placeholder="Try Excel, maths or SQL" value={q} onChange={(e) => update('q', e.target.value)} />
          </label>
          <div className="tabs" role="group" aria-label="Course type">
            {[['all', { name: 'All' }], ...Object.entries(tracks)].map(([k, t]) => (
              <button key={k} aria-pressed={k === track} onClick={() => update('track', k)}>{t.name}</button>
            ))}
          </div>
        </div>
      </div></section>
      <section className="band"><div className="wrap">
        <p role="status" className="count">{shown.length} {shown.length === 1 ? 'course' : 'courses'}</p>
        {shown.length
          ? <div className="course-grid">{shown.map((c) => <CourseCard key={c.id} course={c} />)}</div>
          : <div className="empty"><h2>No course matches that search</h2><p>Try a shorter word, or clear the search to see everything.</p><button className="btn" onClick={() => setParams({}, { replace: true })}>Show all courses</button></div>}
      </div></section>
    </>
  )
}
