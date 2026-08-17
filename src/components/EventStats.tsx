import { eventData } from '../data/eventData'

const stats = [
  {
    value: eventData.deadlines.eurekaRegistrationShort,
    label: 'Registration Deadline',
  },
  {
    value: eventData.deadlines.pitchingShort,
    label: 'Campus Pitch Day',
  },
  {
    value: eventData.deadlines.finalSubmissionShort,
    label: 'Results & Zonals',
  },
  {
    value: eventData.teamSize.label,
    label: 'Members / Team',
  },
  {
    value: eventData.pitchDuration.label,
    label: 'Pitch + Jury Q&A',
  },
]

export function EventStats() {
  return (
    <section className="bg-surface border-y border-hairline py-10 md:py-14 text-ink">
      <div className="mx-auto max-w-content px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-hairline bg-canvas p-4 text-center shadow-xs">
              <p className="font-sans text-2xl font-bold tracking-tight text-ink md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-mono font-medium text-steel uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



