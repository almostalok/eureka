import { type ReactNode } from 'react'
import { useReveal } from '../../hooks/useReveal'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  dark?: boolean
}

export function Section({ id, children, className = '', dark = false }: SectionProps) {
  const ref = useReveal<HTMLElement>()

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal section-padding ${dark ? 'bg-ink text-white' : ''} ${className}`}
    >
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  )
}

interface SectionHeadingProps {
  children: ReactNode
  className?: string
  light?: boolean
}

export function SectionHeading({ children, className = '', light = false }: SectionHeadingProps) {
  return (
    <h2
      className={`font-serif text-3xl font-medium tracking-tight md:text-4xl lg:text-[2.75rem] lg:leading-tight ${
        light ? 'text-white' : 'text-ink'
      } ${className}`}
    >
      {children}
    </h2>
  )
}
