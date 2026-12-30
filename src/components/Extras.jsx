import { site } from '../data/site.js'

const words = ['Class 1 to 10', 'DCA', 'PGDCA', 'ADCA', 'Web development', 'Python', 'Java', 'JavaScript', 'Data structures', 'RDBMS', 'Tally', 'C and C++']

// Moving ribbon of subjects. Hidden from screen readers, as every course is listed elsewhere.
export function Ribbon() {
  return (
    <div className="ribbon" aria-hidden="true">
      <div>{[0, 1].map((k) => <span key={k}>{words.map((w) => <b key={w}>{w}</b>)}</span>)}</div>
    </div>
  )
}

export function PaperPlane() {
  return (
    <svg className="plane" viewBox="0 0 460 170" aria-hidden="true">
      <path d="M8 150c70 14 130-10 160-54 24-36-8-70-36-46-34 30 24 96 104 74 40-11 66-34 90-52" fill="none" stroke="#2b1747" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 14" />
      <g className="bob"><g transform="translate(330 8)">
        <path d="M0 52L122 0 86 92 50 66z" fill="#fff" /><path d="M122 0L50 66l4 34 16-20z" fill="#e5402a" /><path d="M122 0L50 66 0 52z" fill="#fff6e0" /><path d="M122 0L70 80l16 12z" fill="#ffd9c9" />
      </g></g>
    </svg>
  )
}

export function ChatArt() {
  return (
    <svg className="chat-art" viewBox="0 0 420 300" aria-hidden="true">
      <ellipse cx="205" cy="284" rx="150" ry="10" fill="#2b1747" opacity=".25" />
      <g transform="rotate(-7 200 150)">
        <rect x="122" y="14" width="156" height="266" rx="24" fill="#2b1747" /><rect x="133" y="36" width="134" height="214" rx="8" fill="#fff6e0" />
        <path d="M133 74V44a8 8 0 0 1 8-8h118a8 8 0 0 1 8 8v30z" fill="#0c7a80" /><circle cx="152" cy="55" r="10" fill="#ffc42e" /><path d="M172 55h56" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="200" cy="265" r="7" fill="#fff6e0" />
      </g>
      <g className="bob"><path d="M28 92h166a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H70l-26 24v-24H28a16 16 0 0 1-16-16v-44a16 16 0 0 1 16-16z" fill="#fff" /><path d="M36 118h138M36 142h92" stroke="#2b1747" strokeWidth="9" strokeLinecap="round" /></g>
      <g className="bob late"><path d="M236 176h148a16 16 0 0 1 16 16v36a16 16 0 0 1-16 16h-16v22l-24-22H236a16 16 0 0 1-16-16v-36a16 16 0 0 1 16-16z" fill="#7fd6d0" /><path d="M246 211l14 14 26-28M308 211h68" fill="none" stroke="#2b1747" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  )
}

export function WhatsAppButton() {
  if (!site.whatsapp) return null
  return (
    <a className="wa-btn" aria-label="WhatsApp us" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-6 5v-5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#fff" /><path d="M7 8h10M7 12h6" stroke="#0b7a3e" strokeWidth="2" strokeLinecap="round" /></svg>
      <span>WhatsApp us</span>
    </a>
  )
}
