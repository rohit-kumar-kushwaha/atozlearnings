import { Link } from 'react-router-dom'
import { LogoMark } from '../components/Logo.jsx'

export default function About() {
  return (
    <>
      <title>About | AtoZlearnings Institute</title>
      <section className="page-head"><div className="wrap split">
        <div>
          <h1>One institute, from first letters to first job skills</h1>
          <p className="lead">A child can join us in class 1, return after class 10 for a computer diploma, and stay on to learn programming.</p>
        </div>
        <div className="big-mark"><LogoMark size={260} /></div>
      </div></section>
      <section className="band"><div className="wrap split">
        <h2>How we like to teach</h2>
        <dl className="facts">
          <div><dt>Understand first</dt><dd>We explain the idea before the formula, the shortcut or the syntax.</dd></div>
          <div><dt>Practise every topic</dt><dd>School students solve problems. Computer students work at the keyboard.</dd></div>
          <div><dt>Ask freely</dt><dd>No question is too small, for a class 2 student or a graduate.</dd></div>
        </dl>
      </div></section>
      <section className="band teal-band"><div className="wrap split">
        <div><h2>What our logo means</h2></div>
        <div>
          <p className="lead">Look for the Z first. Its slanting stroke is also the left side of an A, and a pencil completes the letter. Start to finish, joined by practice.</p>
          <Link className="btn light" to="/courses">See all courses</Link>
        </div>
      </div></section>
    </>
  )
}
