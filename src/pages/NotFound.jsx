import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page-head"><div className="wrap">
      <title>Page not found | AtoZlearnings Institute</title>
      <h1>We could not find that page</h1>
      <p className="lead">The link may be old. All our courses are listed in one place.</p>
      <Link className="btn" to="/courses">See all courses</Link>
    </div></section>
  )
}
