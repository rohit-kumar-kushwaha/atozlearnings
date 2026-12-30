// The mark: a Z whose diagonal is also the left leg of an A.
// The A's right leg is a pencil, so one shape reads as both A and Z.
export function LogoMark({ size = 48, light = false }) {
  const letter = light ? '#ffffff' : '#2b1747'
  const pencil = light ? '#ffc42e' : '#e5402a'
  const shade = light ? '#e09a00' : '#b92c1a'
  return (
    <svg width={size * 1.08} height={size} viewBox="0 0 108 100" aria-hidden="true">
      <g transform="translate(60 16) rotate(-27.8)">
        <path d="M-7.5 0h15v60h-15z" fill={pencil} />
        <path d="M2.5 0h5v60h-5z" fill={shade} />
        <path d="M-7.5 60h15L0 82z" fill="#ffe3b0" />
        <path d="M-2.7 74h5.4L0 82z" fill={letter} />
      </g>
      <path d="M12 16h48L22 84h40" fill="none" stroke={letter} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Logo({ light = false, size = 48 }) {
  return (
    <span className={light ? 'logo light' : 'logo'}>
      <LogoMark size={size} light={light} />
      <span className="logo-text">
        <b>AtoZlearnings</b>
        <span>Institute</span>
      </span>
    </span>
  )
}
