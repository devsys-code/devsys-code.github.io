type Size = 'sm' | 'md'

const box: Record<Size, string> = {
  sm: 'size-6 rounded-md text-[0.55rem]',
  md: 'size-8 rounded-lg text-[0.7rem]',
}

const word: Record<Size, string> = {
  sm: 'text-sm',
  md: 'text-base',
}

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
      className={`grid place-items-center bg-brand-700 font-bold tracking-tight text-white ${box[size]} ${monogramClassName ?? ''}`}
      aria-hidden="true"
    >
      DS
    </span>
    {wordmark && (
      <span className={`font-semibold tracking-tight ${word[size]} ${wordmarkClassName ?? 'text-zinc-900 dark:text-white'}`}>
        DevSys Code
      </span>
    )}
  </span>
)
