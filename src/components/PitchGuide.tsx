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
    <Section id="pitch-preparation" className="bg-surface">
      <SectionHeading className="mb-14 md:mb-16">
        Build a Better 2-Minute Pitch.
      </SectionHeading>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((point) => (
          <div key={point.number} className="border-t border-surface-border pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-ink-subtle">
              {point.number} {point.title}
            </p>
            <p className="mt-2 font-serif text-lg text-ink md:text-xl">
              {point.question}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <Button href={eventData.pitchPreparationUrl} variant="secondary">
          Pitch Preparation Guide →
        </Button>
      </div>
    </Section>
  )
}
