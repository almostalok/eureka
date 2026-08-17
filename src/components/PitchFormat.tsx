import { eventData } from '../data/eventData'

const phases = [
  { time: `${eventData.pitchDuration.pitch}:00 MIN`, label: 'Startup Pitch Deck Presentation' },
  { time: `${eventData.pitchDuration.qa}:00 MIN`, label: 'Jury Q&A & Investor Feedback' },
]

export function PitchFormat() {
  return (
    <section id="pitch-format" className="bg-canvas border-b border-hairline px-6 py-16 md:px-12 md:py-24 lg:px-20 text-ink">
      <div className="mx-auto max-w-4xl rounded-xl border border-hairline bg-tint-yellow-bold p-8 md:p-12 text-charcoal shadow-card">
        <span className="rounded bg-black/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-charcoal">
          Pitching Structure
        </span>
        
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          Five Minutes. Make Them Count.
        </h2>
        
        <p className="mt-2 text-base text-slate max-w-2xl">
          Every qualified team gets 5 minutes live on stage evaluated by expert mentors and investors.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {phases.map((phase) => (
            <div
              key={phase.label}
              className="rounded-lg border border-black/10 bg-canvas p-6 shadow-xs text-ink"
            >
              <p className="font-mono text-3xl font-extrabold text-primary">
                {phase.time}
              </p>
              <p className="mt-2 text-xs font-mono font-semibold uppercase tracking-wider text-steel">
                {phase.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


