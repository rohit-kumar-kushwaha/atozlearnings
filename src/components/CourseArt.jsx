// One small picture per course, drawn in a 120 x 120 box.
const W = '#fff', S = '#ffc42e', K = '#2b1747', P = '#ff9f9f', T = '#5cc6c0', R = '#ff7a5c'
const font = { fontFamily: "'Baloo 2', sans-serif", fontWeight: 800, textAnchor: 'middle' }
const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

const Window = ({ children }) => (
  <>
    <rect x="8" y="18" width="104" height="84" rx="10" fill={W} />
    <path d="M8 38V28a10 10 0 0 1 10-10h84a10 10 0 0 1 10 10v10z" fill={S} />
    <path d="M20 28h.1M31 28h.1M42 28h.1" stroke={K} strokeWidth="6" {...line} />
    {children}
  </>
)
const Screen = ({ children }) => (
  <>
    <path d="M50 84h20l5 22H45z" fill={T} /><path d="M34 107h52" stroke={W} strokeWidth="7" {...line} />
    <rect x="6" y="12" width="108" height="76" rx="9" fill={K} /><rect x="13" y="19" width="94" height="62" rx="4" fill={W} />
    {children}
  </>
)

const art = {
  'class-1-5': <>
    {[[8, 62, S, 'A'], [62, 62, P, 'B'], [35, 10, W, 'C']].map(([x, y, c, l]) => (
      <g key={l}><rect x={x} y={y} width="50" height="50" rx="8" fill={c} /><path d={`M${x} ${y + 42}h50a8 8 0 0 1-8 8H${x + 8}a8 8 0 0 1-8-8z`} fill={K} opacity=".2" /><text x={x + 25} y={y + 38} fontSize="38" fill={K} {...font}>{l}</text></g>
    ))}
  </>,
  'class-6-8': <>
    <path d="M46 12v34L16 96a10 10 0 0 0 9 15h70a10 10 0 0 0 9-15L74 46V12z" fill={W} />
    <path d="M33 72h54l16 26a8 8 0 0 1-7 12H24a8 8 0 0 1-7-12z" fill={S} /><path d="M40 12h40" stroke={K} strokeWidth="8" {...line} />
    <circle cx="48" cy="92" r="7" fill={W} /><circle cx="70" cy="84" r="5" fill={W} /><circle cx="80" cy="99" r="4" fill={W} /><circle cx="62" cy="58" r="5" fill={P} />
  </>,
  'class-9-10': <>
    <path d="M22 8h56l22 22v82H22z" fill={W} /><path d="M78 8v22h22z" fill={P} />
    <text x="50" y="54" fontSize="38" fill="#c93620" {...font}>A+</text>
    <path d="M36 70h48M36 84h48M36 98h28" stroke={T} strokeWidth="5" {...line} />
    <path d="M84 104l22-40 9 5-22 40-10 6z" fill={S} /><path d="M84 104l9 5-10 6z" fill={K} />
  </>,
  dca: <Screen><path d="M24 32h44M24 44h58M24 56h36M24 68h50" stroke={T} strokeWidth="5" {...line} /><path d="M86 58v18M95 46v30" stroke={R} strokeWidth="7" {...line} /></Screen>,
  adca: <Screen><rect x="21" y="27" width="36" height="46" rx="3" fill={P} /><rect x="63" y="27" width="36" height="20" rx="3" fill={S} /><rect x="63" y="53" width="36" height="20" rx="3" fill={T} /><path d="M66 100l40-46 10 9-40 45-14 5z" fill={R} /><path d="M66 100l10 8-14 5z" fill={K} /></Screen>,
  pgdca: <>
    <path d="M28 56v32c0 20 64 20 64 0V56z" fill={S} /><path d="M60 18l56 28-56 28L4 46z" fill={K} /><path d="M60 18l56 28-56 6z" fill={W} opacity=".18" />
    <path d="M60 46l42 8v28" stroke={W} strokeWidth="5" {...line} /><path d="M96 80h12l4 24H92z" fill={W} />
  </>,
  tally: <>
    <rect x="22" y="6" width="76" height="108" rx="10" fill={W} /><rect x="32" y="16" width="56" height="26" rx="4" fill={K} /><text x="74" y="37" fontSize="22" fill={S} {...font}>₹</text>
    {[52, 70, 88].flatMap((y, r) => [32, 53, 74].map((x, c) => <rect key={`${x}${y}`} x={x} y={y} width="14" height="12" rx="3" fill={c === 2 ? (r === 2 ? '#c93620' : S) : T} />))}
  </>,
  python: <Window><path d="M22 52l10 8-10 8M42 68h20" stroke={K} strokeWidth="6" {...line} /><path d="M22 86h36M68 86h26" stroke={T} strokeWidth="6" {...line} /></Window>,
  'web-development': <Window>
    <rect x="18" y="47" width="50" height="28" rx="4" fill={T} /><path d="M78 50h24M78 61h24M78 72h14" stroke={P} strokeWidth="5" {...line} />
    <path d="M32 82l-9 7 9 7M54 82l9 7-9 7M46 80l-6 18" stroke="#c93620" strokeWidth="5" {...line} />
  </Window>,
  java: <>
    <path d="M84 58h10a13 13 0 0 1 0 28H82" stroke={W} strokeWidth="8" {...line} /><path d="M18 50h68v28a24 24 0 0 1-24 24H42a24 24 0 0 1-24-24z" fill={W} /><path d="M18 50h68v10H18z" fill={S} />
    <path d="M10 111h86" stroke={S} strokeWidth="7" {...line} /><path d="M38 38c-10-10 8-14 0-26M58 38c-10-10 8-14 0-26" stroke={P} strokeWidth="6" {...line} />
  </>,
  javascript: <Window><text x="60" y="87" fontSize="46" fill="#c93620" {...font}>{'{ }'}</text></Window>,
  'data-structures': <>
    <path d="M60 24L32 60 16 96M32 60l16 36M60 24l28 36 14 36" stroke={W} strokeWidth="6" {...line} />
    {[[60, 22, 15, S], [32, 60, 13, P], [88, 60, 13, P], [16, 97, 11, T], [48, 97, 11, T], [102, 97, 11, T]].map(([x, y, r, c]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={c} />)}
  </>,
  rdbms: <>
    {[[82, T], [54, P], [26, S]].map(([y, c]) => <g key={y}><path d={`M16 ${y}v16c0 18 88 18 88 0V${y}z`} fill={c} /><path d={`M104 ${y}v16c0 9-22 13.5-44 13.5V${y}z`} fill={K} opacity=".14" /><ellipse cx="60" cy={y} rx="44" ry="13" fill={W} /></g>)}
  </>,
  'c-cpp': <>
    <path d="M42 8v104M60 8v104M78 8v104M8 42h104M8 60h104M8 78h104" stroke={S} strokeWidth="6" {...line} /><rect x="22" y="22" width="76" height="76" rx="10" fill={W} /><text x="60" y="78" fontSize="52" fill={K} {...font}>C</text>
  </>,
}

export default function CourseArt({ id }) {
  return <svg className="course-art" viewBox="0 0 120 120" aria-hidden="true">{art[id]}</svg>
}
