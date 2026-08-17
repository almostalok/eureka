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
    <Section className="px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24">
      <SectionHeading className="mb-8 sm:mb-12 md:mb-16">More Than a Pitch.</SectionHeading>

      <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 md:gap-x-12 md:gap-y-10 lg:grid-cols-4">
        {benefits.map((item) => (
          <div key={item.title} className="rounded-lg border border-hairline/60 bg-canvas p-5 sm:p-0 sm:border-0 sm:bg-transparent shadow-xs sm:shadow-none">
            <h3 className="font-serif text-lg sm:text-xl font-medium text-ink md:text-2xl">
              {item.title}
            </h3>
            <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-ink-muted md:text-base">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

