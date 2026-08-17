import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { Section, SectionHeading } from './ui/Section'

const points = [
  { number: '01', title: 'Problem', question: 'What needs fixing?' },
  { number: '02', title: 'Solution', question: 'What are you building?' },
  { number: '03', title: 'Market', question: 'Who needs it?' },
  { number: '04', title: 'Traction', question: 'What have you validated?' },
  { number: '05', title: 'Business Model', question: 'How will it make money?' },
  { number: '06', title: 'Closing', question: 'Why should the jury remember you?' },
]

export function PitchGuide() {
  return (
    <Section id="pitch-preparation" className="bg-surface px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24">
      <SectionHeading className="mb-10 sm:mb-14 md:mb-16">
        Build a Better 2-Minute Pitch.
      </SectionHeading>

      <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((point) => (
          <div key={point.number} className="border-t border-hairline pt-4 sm:pt-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-wider text-steel">
              {point.number} {point.title}
            </p>
            <p className="mt-1.5 font-sans text-base sm:text-lg text-ink md:text-xl font-semibold">
              {point.question}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 sm:mt-12">
        <Button
          href={eventData.pitchPreparationUrl}
          variant="secondary"
          className="w-full sm:w-auto font-semibold text-center justify-center"
        >
          Pitch Preparation Guide →
        </Button>
      </div>
    </Section>
  )
}

