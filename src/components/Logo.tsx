type Size = 'sm' | 'md'

const box: Record<Size, string> = {
  sm: 'size-6 rounded-md',
  md: 'size-8 rounded-lg',
}

const glyph: Record<Size, string> = {
  sm: 'size-3.5',
  md: 'size-[1.15rem]',
}

const word: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-base',
}

/** Icono de código </> dentro de la placa verde de la marca. */
export const CodeMark = ({ className = 'size-4' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
    <path d="M8 6.5 3.2 12 8 17.5" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 6.5 20.8 12 16 17.5" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M13.15 5.4 10.85 18.6" stroke="currentColor" strokeWidth="2.15" strokeLinecap="round" />
  </svg>
)

export const Logo = ({
  size = 'md',
  wordmark = true,
  className = '',
  monogramClassName,
  wordmarkClassName,
}: {
  size?: Size
  wordmark?: boolean
  className?: string
  monogramClassName?: string
  wordmarkClassName?: string
}) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <span
      className={`grid place-items-center bg-brand-700 text-white ${box[size]} ${monogramClassName ?? ''}`}
      aria-hidden="true"
    >
      <CodeMark className={glyph[size]} />
    </span>
    {wordmark && (
      <span className={`font-semibold tracking-tight ${word[size]} ${wordmarkClassName ?? 'text-zinc-900 dark:text-white'}`}>
        DevSys Code
      </span>
    )}
  </span>
)
