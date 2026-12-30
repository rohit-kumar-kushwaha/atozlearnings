const PLUM = '#2b1747', RED = '#e5402a', TEAL = '#0c7a80', PINK = '#ff9f9f', PAPER = '#fff6e0'
const palette = [TEAL, RED, PAPER, PLUM, PINK]

// Each step is a stack of books, one book taller than the last.
const steps = ['1–5', '6–8', '9–10', 'DCA', 'PGDCA', 'Java'].map((label, i) => ({ label, x: 16 + i * 102, count: i + 2 }))
const BOOK = 42, GROUND = 560
const tops = [RED, TEAL, PLUM, RED, TEAL, PLUM]

function Book({ x, y, fill, label, shift }) {
  return (
    <g transform={`translate(${x + shift} ${y})`}>
      <rect width="104" height={BOOK - 2} rx="6" fill={fill} />
      <path d={`M0 ${BOOK - 13}h104v5a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6z`} fill="#2b1747" opacity=".2" />
      <path d="M6 3h92" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".45" />
      {label
        ? <text x="52" y="27" textAnchor="middle" fill="#fff" fontSize="23" fontWeight="700" fontFamily="'Baloo 2', sans-serif">{label}</text>
        : <path d="M12 6v28M20 6v28M84 6v28" stroke={fill === PAPER ? RED : '#ffc42e'} strokeWidth="3" />}
    </g>
  )
}

function Student({ x, y, shirt, bag, skin, hair, long, flip }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <rect x="-31" y="-86" width="22" height="42" rx="9" fill={bag} />
      <path d="M-9-42L-12-5M9-42L16-22 14-5" stroke={PLUM} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M-18-3h16M8-3h16" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      {long && <path d="M-22-120c-4 22-4 32-8 44h26z" fill={hair} />}
      <path d="M-15-86q15-9 30 0l3 46h-36z" fill={shirt} />
      <path d="M5-90q8 1 10 4l3 46h-9z" fill={PLUM} opacity=".18" />
      <g className="wave"><path d="M11-80L32-94 42-118" stroke={shirt} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="43" cy="-121" r="7" fill={skin} /></g>
      <path d="M-5-98h10v14h-10z" fill={skin} />
      <circle cx="1" cy="-113" r="20" fill={skin} />
      <path d="M-21-108c-6-26 14-34 26-28 10-1 18 8 16 18-10 0-18-3-23-8-3 8-8 14-19 18z" fill={hair} />
      <circle cx="11" cy="-112" r="2.4" fill={PLUM} />
      <path d="M6-103q6 4 10-1" stroke={PLUM} strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </g>
  )
}

export default function StairScene() {
  const top = (i) => GROUND - steps[i].count * BOOK
  return (
    <svg className="scene" viewBox="0 0 660 600" role="img" aria-label="Two students climb a staircase of books marked class 1 to 5, class 6 to 8, class 9 to 10, DCA, PGDCA and Java">
      <circle cx="420" cy="265" r="238" fill="#ffd766" />
      <circle cx="420" cy="265" r="172" fill="#ffe390" />
      <path className="drift" d="M52 176h118a27 27 0 0 0-5-53 40 40 0 0 0-74-13 34 34 0 0 0-39 66z" fill="#fff6e0" />
      <path className="drift late" d="M300 92h84a19 19 0 0 0-3-37 28 28 0 0 0-52-9 24 24 0 0 0-29 46z" fill="#fff6e0" />
      <path d="M0 560h660v14H0z" fill={PLUM} />

      {[['अ', 128, 262, RED], ['+', 232, 232, PLUM], ['π', 358, 326, TEAL], ['{ }', 446, 150, PLUM], ['?', 36, 330, TEAL]].map(([t, x, y, c], i) => (
        <text key={t} className="bob" style={{ animationDelay: `${i * -0.7}s` }} x={x} y={y} fontSize="46" fontWeight="800" fontFamily="'Baloo 2', sans-serif" fill={c}>{t}</text>
      ))}

      {steps.map((s, i) => (
        <g key={s.label}>
          {Array.from({ length: s.count }, (_, k) => (
            <Book key={k} x={s.x} y={GROUND - (k + 1) * BOOK} shift={k === s.count - 1 ? 0 : ((k * 7 + i * 5) % 3) * 3 - 3}
              fill={k === s.count - 1 ? tops[i] : palette[(k + i * 2) % 5]} label={k === s.count - 1 ? s.label : ''} />
          ))}
        </g>
      ))}

      {/* A sits on the first step */}
      <g transform={`translate(68 ${top(0)})`}>
        <path d="M-36-2L0-92 36-2" fill="none" stroke={PLUM} strokeWidth="19" strokeLinejoin="round" strokeLinecap="round" transform="translate(0 -9)" />
        <path d="M-20-38h40" stroke={RED} strokeWidth="15" strokeLinecap="round" />
      </g>

      <Student x={262} y={top(2)} shirt="#fff" bag={RED} skin="#b97748" hair={PLUM} />
      <Student x={468} y={top(4)} shirt={PINK} bag={TEAL} skin="#8f5733" hair="#1d0f31" long />

      {/* Z flies from the last step */}
      <g transform={`translate(566 ${top(5)})`}>
        <path d="M0 0v-196" stroke={PLUM} strokeWidth="9" strokeLinecap="round" />
        <g className="flag"><path d="M4-192q24-12 44 0t42 0v86q-20 12-42 0t-44 0z" fill={RED} />
        <path d="M48-192q20 12 42 0v86q-20 12-42 0z" fill={PLUM} opacity=".14" />
        <path d="M31-168h32L32-128h33" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
    </svg>
  )
}
