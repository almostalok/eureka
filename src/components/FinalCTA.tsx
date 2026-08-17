import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function FinalCTA() {
  return (
    <section id="final-cta" className="bg-canvas border-b border-hairline px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 text-ink">
      <div className="mx-auto max-w-4xl rounded-xl border border-hairline bg-surface p-6 sm:p-10 md:p-16 text-center shadow-card">
        <span className="rounded-full bg-tint-lavender px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-primary">
          Ready to Pitch?
        </span>

        <h2 className="mt-4 font-sans text-2.5xl sm:text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          Register Your Startup Today
        </h2>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-slate max-w-xl mx-auto">
          Register on the Eureka! portal using our official NEC Code, retrieve your generated Eureka! Team ID, and submit our campus form.
        </p>

        <div className="my-6 sm:my-8 inline-flex flex-col items-center gap-1.5 rounded-xl border border-hairline bg-canvas p-4 sm:p-5 shadow-xs max-w-full">
          <span className="text-[0.65rem] sm:text-[0.7rem] font-mono font-bold uppercase tracking-widest text-steel">
            Official NEC Referral Code
          </span>
          <NecId size="lg" />
        </div>

        <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row items-stretch sm:items-center max-w-md sm:max-w-none mx-auto">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
            className="w-full sm:w-auto font-semibold text-sm !px-6 !py-3.5 text-center justify-center"
          >
            Step 1: Register on Eureka! →
          </Button>
          <Button
            href={eventData.startupSubmissionUrl}
            external={true}
            variant="secondary"
            className="w-full sm:w-auto font-medium text-sm !px-6 !py-3.5 text-center justify-center"
          >
            Step 2: Submit Our Form →
          </Button>
        </div>
      </div>
    </section>
  )
}





