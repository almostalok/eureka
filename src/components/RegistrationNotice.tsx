import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function RegistrationNotice() {
  return (
    <section id="register-notice" className="bg-canvas border-b border-hairline px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-20 text-ink">
      <div className="mx-auto max-w-4xl rounded-xl border border-hairline bg-tint-peach p-5 sm:p-8 md:p-12 text-charcoal shadow-card">
        <span className="rounded bg-[#793400]/10 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#793400]">
          Important Requirement
        </span>

        <h2 className="mt-3 font-sans text-2xl font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
          Complete Eureka! Registration First
        </h2>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-charcoal">
          Your registration on the Eureka! portal must be submitted by{' '}
          <strong className="text-ink font-mono font-bold">
            {eventData.deadlines.eurekaRegistration}
          </strong>{' '}
          using {eventData.organizer}'s official NEC Referral Code below.
        </p>

        <div className="my-5 sm:my-6 rounded-lg border border-hairline bg-canvas p-4 sm:p-5 text-ink shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-steel">
                Official E-Cell ITSEC NEC Code
              </p>
              <p className="text-xs text-slate mt-0.5 sm:mt-1">
                Enter this code in the referral section on the Eureka portal
              </p>
            </div>
            <NecId size="lg" />
          </div>
        </div>

        <p className="text-xs text-slate leading-relaxed max-w-2xl">
          After completing Step 1 on the Eureka portal, copy your generated Eureka! Team ID (<code className="text-primary font-mono font-bold">EUR-2026-XXXX</code>) and submit our internal campus form to finalize your registration.
        </p>

        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
            className="w-full sm:w-auto font-semibold text-center justify-center !py-3"
          >
            1. Open Eureka Portal →
          </Button>
          <Button
            href={eventData.startupSubmissionUrl}
            external={true}
            variant="dark"
            className="w-full sm:w-auto font-medium text-center justify-center !py-3"
          >
            2. Submit Eureka ID in Our Form →
          </Button>
        </div>
      </div>
    </section>
  )
}




