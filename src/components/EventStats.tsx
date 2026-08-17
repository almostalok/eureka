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
    <section className="bg-surface border-y border-hairline py-8 sm:py-10 md:py-14 text-ink">
      <div className="mx-auto max-w-content px-4 sm:px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`rounded-lg border border-hairline bg-canvas p-3.5 sm:p-4 text-center shadow-xs ${
                index === stats.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <p className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-ink md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[0.65rem] sm:text-xs font-mono font-medium text-steel uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}




