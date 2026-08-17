import { Section, SectionHeading } from './ui/Section'

const benefits = [
  {
    title: 'Pitch',
    description: 'Present your startup to an experienced jury.',
  },
  {
    title: 'Feedback',
    description: 'Get direct questions and constructive feedback.',
  },
  {
    title: 'Exposure',
    description: 'Meet founders, mentors and other entrepreneurial teams.',
  },
  {
    title: 'Eureka! Opportunity',
    description:
      'Top-performing teams get an opportunity for faster evaluation toward the next stage of Eureka! 2026.',
  },
]

export function Benefits() {
  return (
    <Section>
      <SectionHeading className="mb-14 md:mb-16">More Than a Pitch.</SectionHeading>

      <div className="grid gap-10 md:grid-cols-2 md:gap-x-16 md:gap-y-12 lg:grid-cols-4">
        {benefits.map((item) => (
          <div key={item.title}>
            <h3 className="font-serif text-xl font-medium text-ink md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}
