interface RollingDigitProps {
  digit: string
}

function RollingDigit({ digit }: RollingDigitProps) {
  const numeric = Number(digit)
  if (Number.isNaN(numeric)) {
    return <span>{digit}</span>
  }

  return (
    <span className="relative inline-block h-[1.15em] w-[0.62em] overflow-hidden align-bottom">
      <span
        className="flex flex-col transition-transform duration-300 ease-out"
        style={{ transform: `translateY(-${numeric * 10}%)` }}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i} className="h-[1.15em] leading-[1.15em]">
            {i}
          </span>
        ))}
      </span>
    </span>
  )
}

interface RollingNumberProps {
  value: number
  suffix?: string
}

export function RollingNumber({ value, suffix = '' }: RollingNumberProps) {
  const chars = String(value).split('')

  return (
    <span className="inline-flex items-baseline tabular-nums">
      {chars.map((char, idx) => (
        <RollingDigit key={`${idx}-${chars.length}`} digit={char} />
      ))}
      {suffix ? <span className="ml-0.5">{suffix}</span> : null}
    </span>
  )
}
