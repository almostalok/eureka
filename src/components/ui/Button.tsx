import { type ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'on-dark' | 'secondary-on-dark' | 'ghost' | 'text'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: ButtonVariant
  external?: boolean
  className?: string
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-white hover:bg-primary-pressed shadow-xs border border-primary/90 active:scale-[0.99]',
  secondary:
    'bg-canvas text-ink hover:bg-surface border border-hairline-strong shadow-xs active:scale-[0.99]',
  dark:
    'bg-ink-deep text-white hover:bg-ink shadow-xs border border-ink-deep active:scale-[0.99]',
  'on-dark':
    'bg-white text-ink hover:bg-slate-100 shadow-xs border border-white active:scale-[0.99]',
  'secondary-on-dark':
    'bg-transparent text-white hover:bg-white/10 border border-slate/60 active:scale-[0.99]',
  ghost:
    'bg-transparent text-charcoal hover:text-ink hover:bg-surface border border-transparent',
  text:
    'bg-transparent text-primary font-medium hover:text-primary-pressed border-0 underline-offset-4 hover:underline px-0 py-0',
}

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  className = '',
}: ButtonProps) {
  const isExternal = external || href.startsWith('http')
  const base =
    'inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium tracking-tight rounded-md transition-all duration-150 motion-reduce:transition-none'

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}



