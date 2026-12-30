import { useState } from 'react'
import { Link } from 'react-router-dom'

const langs = {
  Python: { id: 'python', code: (n) => `name = "${n}"\nfor i in range(3):\n    print("Hello", name)` },
  Java: { id: 'java', code: (n) => `class Main {\n  public static void main(String[] args) {\n    String name = "${n}";\n    for (int i = 0; i < 3; i++)\n      System.out.println("Hello " + name);\n  }\n}` },
  JavaScript: { id: 'javascript', code: (n) => `const name = "${n}";\nfor (let i = 0; i < 3; i++) {\n  console.log("Hello", name);\n}` },
}

export default function CodeDemo() {
  const [lang, setLang] = useState('Python')
  const [name, setName] = useState('Asha')
  // Quotes and backslashes would break the sample code, so leave them out.
  const safe = name.replace(/["\\]/g, '')
  return (
    <div className="demo">
      <div className="tabs" role="group" aria-label="Programming language">
        {Object.keys(langs).map((l) => <button key={l} aria-pressed={l === lang} onClick={() => setLang(l)}>{l}</button>)}
      </div>
      <pre tabIndex="0" aria-label={`${lang} code`}><code>{langs[lang].code(safe)}</code></pre>
      <div className="run">
        <label htmlFor="demo-name">Type your name
          <input id="demo-name" value={name} maxLength="16" onChange={(e) => setName(e.target.value)} />
        </label>
        <output htmlFor="demo-name">
          <span>What it prints</span>
          {[0, 1, 2].map((i) => <b key={i}>Hello {safe}</b>)}
        </output>
      </div>
      <Link to={`/courses/${langs[lang].id}`}>See the {lang} course</Link>
    </div>
  )
}
