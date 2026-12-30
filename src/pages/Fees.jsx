import { Link } from 'react-router-dom'
import { courseForClass, courseLength, courses, tracks } from '../data/courses.js'
import { classFee, courseFee } from '../data/fees.js'

const Fee = ({ text, id }) => text ? <b>{text}</b> : <Link to={`/contact?course=${id}`}>Ask us</Link>

export default function Fees() {
  return (
    <>
      <title>Fees | AtoZlearnings Institute</title>
      <section className="page-head"><div className="wrap">
        <h1>Fees</h1>
        <p className="lead">One monthly fee covers all subjects for class 1 to 10. Computer and programming fees are for the full course.</p>
      </div></section>
      <section className="band"><div className="wrap split fees">
        <table>
          <caption>Class 1 to 10, all subjects</caption>
          <thead><tr><th scope="col">Class</th><th scope="col">Fee</th></tr></thead>
          <tbody>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <tr key={n}><th scope="row"><Link to={`/courses/${courseForClass(n).id}`}>Class {n}</Link></th><td><Fee text={classFee(n)} id={courseForClass(n).id} /></td></tr>
            ))}
          </tbody>
        </table>
        <div>
          {['diploma', 'code'].map((k) => (
            <table key={k}>
              <caption>{tracks[k].name}</caption>
              <thead><tr><th scope="col">Course</th><th scope="col">Fee</th></tr></thead>
              <tbody>
                {courses.filter((c) => c.track === k).map((c) => (
                  <tr key={c.id}><th scope="row"><Link to={`/courses/${c.id}`}>{c.code === 'DS' ? 'Data structures' : c.code}</Link><small>{courseLength(c)}</small></th><td><Fee text={courseFee(c.id)} id={c.id} /></td></tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </div></section>
    </>
  )
}
