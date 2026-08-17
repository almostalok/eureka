import { type ReactNode } from 'react'
import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

const steps: {
  number: string
  title: string
  subtitle: string
  cardBg: string
  tagColor: string
  id?: string
  content: ReactNode
}[] = [
  {
    number: '01',
    title: 'Register on Eureka! Portal (with NEC Code)',
    subtitle: 'MANDATORY FIRST STEP',
    cardBg: 'bg-tint-sky',
    tagColor: 'bg-white text-navy font-bold',
    content: (
      <div className="space-y-4">
        <p className="text-charcoal text-sm leading-relaxed">
          Create your team profile on the official <strong className="text-ink font-semibold">Eureka! 2026 platform</strong>. During registration, enter our official NEC Referral Code in the referral box.
        </p>

        <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-steel">
                Official E-Cell ITSEC NEC Code
              </p>
              <p className="text-xs text-slate mt-0.5">
                Click code to copy & paste on Eureka portal
              </p>
            </div>
            <NecId size="md" />
          </div>

          <div className="mt-3 border-t border-hairline-soft pt-2.5 flex flex-wrap items-center justify-between text-xs text-charcoal font-mono">
            <span>Deadline: {eventData.deadlines.eurekaRegistration}</span>
            <span className="text-primary font-bold">100% Free</span>
          </div>
        </div>

        <div className="pt-1">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
            className="w-full sm:w-auto font-semibold text-center justify-center"
          >
            Step 1: Open Eureka Registration Portal →
          </Button>
        </div>
      </div>
    ),
  },
  {
    number: '02',
    title: 'Copy Your Eureka! Team ID',
    subtitle: 'AUTOMATICALLY GENERATED',
    cardBg: 'bg-tint-lavender',
    tagColor: 'bg-white text-primary font-bold',
    content: (
      <div className="space-y-4">
        <p className="text-charcoal text-sm leading-relaxed">
          Once your Eureka! registration is submitted, your unique <strong className="text-ink font-semibold">Eureka! Team ID</strong> (<code className="bg-canvas border border-hairline px-2 py-0.5 rounded font-mono font-bold text-primary">EUR-2026-XXXX</code>) is generated.
        </p>

        <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-steel">
            Where to find your Eureka! Team ID:
          </p>
          <ul className="mt-2 space-y-1 text-xs text-charcoal list-disc list-inside">
            <li>On your Eureka! portal dashboard after submitting</li>
            <li>In your registration confirmation email</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    number: '03',
    title: 'Submit Our E-Cell ITSEC Form',
    subtitle: 'FINAL REGISTRATION STEP',
    cardBg: 'bg-tint-peach',
    tagColor: 'bg-white text-[#793400] font-bold',
    id: 'submit-startup',
    content: (
      <div className="space-y-4">
        <p className="text-charcoal text-sm leading-relaxed">
          Fill out the internal campus submission form for {eventData.organizer}. Provide your startup details along with your <strong className="text-ink font-semibold">Eureka! Team ID</strong>.
        </p>

        <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
          <p className="text-xs text-charcoal leading-relaxed">
            This confirms your registration for the live campus evaluation round at {eventData.college}.
          </p>
          <div className="mt-4">
            <Button
              href={eventData.startupSubmissionUrl}
              external={true}
              variant="dark"
              className="w-full sm:w-auto font-semibold text-center justify-center"
            >
              Step 3: Submit Startup Form with Eureka ID →
            </Button>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: '04',
    title: 'Campus Pitching Round at ITSEC',
    subtitle: 'LIVE EVALUATION',
    cardBg: 'bg-tint-mint',
    tagColor: 'bg-white text-[#1aae39] font-bold',
    content: (
      <div className="space-y-4">
        <p className="text-charcoal text-sm leading-relaxed">
          Present your startup pitch live in front of our jury panel.
        </p>

        <div className="grid grid-cols-2 gap-4 rounded-lg border border-hairline bg-canvas p-4 text-center shadow-xs">
          <div className="border-r border-hairline-soft pr-2">
            <p className="font-mono text-2xl font-bold text-primary">
              {eventData.pitchDuration.pitch} MIN
            </p>
            <p className="mt-1 text-xs font-mono uppercase tracking-wider text-steel">
              Startup Pitch
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-ink">
              {eventData.pitchDuration.qa} MIN
            </p>
            <p className="mt-1 text-xs font-mono uppercase tracking-wider text-steel">
              Jury Q&A
            </p>
          </div>
        </div>
      </div>
    ),
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-surface border-b border-hairline px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:px-20 text-ink">
      <div className="mx-auto max-w-3xl mb-8 sm:mb-12 text-center md:text-left">
        <span className="rounded-full bg-tint-lavender px-3 py-1 text-xs font-bold text-primary">
          Beginner Guide
        </span>
        <h2 className="mt-3 font-sans text-2.5xl sm:text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          How to Register (Step-by-Step)
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate font-normal">
          Follow these 4 simple steps to complete your registration and qualify for pitching day.
        </p>
      </div>

      <div className="space-y-4 sm:space-y-6 mx-auto max-w-3xl">
        {steps.map((step) => (
          <article
            key={step.number}
            id={step.id}
            className={`grid gap-4 sm:gap-6 rounded-xl border border-hairline ${step.cardBg} p-4 sm:p-6 md:grid-cols-[4.5rem_1fr] md:gap-8 md:p-8 shadow-xs`}
          >
            <div className="flex items-center md:items-start justify-between md:justify-start">
              <span className="font-sans text-3xl sm:text-4xl font-extrabold text-ink/20">
                {step.number}
              </span>
              <span className={`inline-block md:hidden rounded px-2.5 py-0.5 text-xs font-semibold ${step.tagColor}`}>
                {step.subtitle}
              </span>
            </div>

            <div>
              <span className={`hidden md:inline-block rounded px-2.5 py-0.5 text-xs font-semibold ${step.tagColor}`}>
                {step.subtitle}
              </span>
              <h3 className="mt-1 md:mt-2 text-lg font-semibold text-ink sm:text-xl md:text-2xl">
                {step.title}
              </h3>
              <div className="mt-3 sm:mt-4">
                {step.content}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}





