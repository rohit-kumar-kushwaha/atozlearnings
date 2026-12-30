import { Link } from 'react-router-dom'
import StairScene from '../components/StairScene.jsx'
import ClassPicker from '../components/ClassPicker.jsx'
import CourseArt from '../components/CourseArt.jsx'
import CodeDemo from '../components/CodeDemo.jsx'
import ContactDetails from '../components/ContactDetails.jsx'
import { ChatArt, PaperPlane, Ribbon } from '../components/Extras.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { courses } from '../data/courses.js'
import { lines } from '../data/site.js'

const diplomas = courses.filter((c) => c.track === 'diploma').sort((a, b) => a.months - b.months)
const languages = courses.filter((c) => c.track === 'code')

const faqs = [
  ['Should I choose DCA or PGDCA?', 'DCA suits you if you have finished class 10 or 12 and want everyday computer skills. PGDCA is for graduates, and goes deeper into programming, databases and systems.'],
  ['Which programming language should I learn first?', 'Python is the easiest start for most people. Choose Java or C if your college syllabus asks for it, and JavaScript if you want to build websites.'],
  ['Do I need computer experience before joining?', 'No. DCA starts from switching on the computer, and Python starts from the first line of code. For data structures you should already know one language.'],
  ['Can my child learn computers along with school subjects?', 'Yes. Computer basics are part of the class 1 to 5 programme, and computer studies continue in class 6 to 8.'],
]

export default function Home() {
  return (
    <>
      <title>AtoZlearnings Institute: school tuition, computer courses and programming</title>
      <section className="hero">
        <div className="wrap">
          <div>
            <h1>{lines.headline}</h1>
            <p className="slogan">{lines.slogan}</p>
            <p>AtoZlearnings Institute teaches school subjects for class 1 to 10, computer courses like DCA, PGDCA and ADCA, and programming from Python to Java.</p>
            <div className="actions">
              <Link className="btn" to="/courses">See all courses</Link>
              <Link className="btn ghost" to="/contact">Ask about admission</Link>
            </div>
          </div>
          <StairScene />
        </div>
      </section>
      <Ribbon />

      <section className="band teal-band">
        <div className="wrap">
          <h2>Which class is your child in?</h2>
          <ClassPicker />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Computer courses, shortest to longest</h2>
          <p className="lead">Pick by the time you have and what you have already finished.</p>
          <div className="bars">
            {diplomas.map((c) => (
              <Link key={c.id} to={`/courses/${c.id}`}>
                <span className="bar-track"><span className="bar" style={{ width: `${Math.max(28, (c.months / 12) * 100)}%` }}><b>{c.code}</b><span>{c.months} months</span></span></span>
                <span className="bar-info"><strong>{c.name}</strong><span>{c.who}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band web-band">
        <div className="wrap web-panel">
          <div>
            <h2>Want to learn website development?</h2>
            <p className="lead">Get in touch and we will train you, from your first HTML page to a finished website that is live on the internet.</p>
            <div className="actions">
              <Link className="btn light" to="/contact?course=web-development">Ask about training</Link>
              <Link className="btn outline" to="/courses/web-development">See what you will learn</Link>
            </div>
          </div>
          <CourseArt id="web-development" />
        </div>
      </section>

      <section className="band plum-band">
        <div className="wrap split">
          <div>
            <h2>Write real code from day one</h2>
            <p className="lead">The same small program looks different in each language. Put your name in and see what it does.</p>
            <ul className="lang-list">
              {languages.map((c) => <li key={c.id}><Link to={`/courses/${c.id}`}><b>{c.code === 'DS' ? 'Data structures' : c.code}</b><span>{c.short}</span></Link></li>)}
            </ul>
          </div>
          <CodeDemo />
        </div>
      </section>

      <section className="band motivation">
        <div className="wrap">
          <PaperPlane />
          <h2>{lines.motivation}</h2>
          <p lang="hi">{lines.motivationHindi}</p>
          <Link className="btn" to="/contact">Take the first step</Link>
        </div>
      </section>

      <section className="band">
        <div className="wrap split faq">
          <h2>Questions people ask before joining</h2>
          <div>
            {faqs.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="band red-band">
        <div className="wrap split">
          <div>
            <h2>Tell us what you want to learn</h2>
            <p className="lead">Share your name, number and course. We will talk you through batch timings, fees and the right place to start.</p>
            <ContactDetails />
            <ChatArt />
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}
