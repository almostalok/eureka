import { eventData } from '../data/eventData'

export function Eligibility() {
  return (
    <section className="bg-canvas border-b border-hairline px-6 py-16 md:px-12 md:py-24 text-ink">
      <div className="mx-auto max-w-4xl rounded-xl border border-hairline bg-tint-cream p-8 md:p-12 text-charcoal shadow-card">
        <span className="rounded bg-[#523410]/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#523410]">
          Eligibility Guidelines
        </span>

        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          Building Something? You're Welcome.
        </h2>

        <p className="mt-4 text-lg leading-relaxed text-charcoal max-w-2xl font-normal">
          Students with startup ideas, student teams, existing campus startups, and early-stage ventures can all participate.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-black/10 pt-6">
          <div className="rounded bg-canvas border border-hairline px-3.5 py-2 font-mono text-sm font-bold text-primary">
            Team Size: {eventData.teamSize.label} members
          </div>
          <div className="text-xs text-slate font-medium">
            No registered company required. Idea-stage teams are welcome!
          </div>
        </div>
      </div>
    </section>
  )
}

