import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:py-28 text-center">
      {/* Decorative Notion Sticky-Note Dots */}
      <div className="pointer-events-none absolute left-4 top-10 h-3 w-3 sm:left-10 sm:top-16 sm:h-3.5 sm:w-3.5 rounded-full bg-tint-peach opacity-80" />
      <div className="pointer-events-none absolute right-6 top-14 h-3.5 w-3.5 sm:right-16 sm:top-20 sm:h-4 sm:w-4 rounded-full bg-tint-lavender opacity-80" />
      <div className="pointer-events-none absolute left-1/4 bottom-24 h-2.5 w-2.5 sm:bottom-36 sm:h-3 sm:w-3 rounded-full bg-tint-mint opacity-80" />
      <div className="pointer-events-none absolute right-1/4 top-24 h-3 w-3 sm:top-32 sm:h-3.5 sm:w-3.5 rounded-full bg-tint-yellow opacity-80" />
      
      {/* Subtle Mesh Line SVG */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-10" fill="none" stroke="currentColor">
        <path d="M-100 100 C 300 0, 600 300, 1200 100" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M0 400 C 400 200, 800 500, 1400 300" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      <div className="relative mx-auto max-w-content">
        {/* Top Tag Promo Strip */}
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/20 bg-navy-mid/80 px-3.5 py-1.5 text-[0.7rem] sm:text-xs font-medium text-slate-200">
          <span className="h-2 w-2 shrink-0 rounded-full bg-primary animate-pulse" />
          <span className="truncate">{eventData.organizer} · {eventData.eventName} Pitching</span>
        </div>

        {/* Hero Headline */}
        <h1 className="mt-6 sm:mt-8 mx-auto max-w-4xl font-sans text-3xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl tracking-tight">
          Pitch your startup to <span className="text-primary font-bold">Eureka! 2026</span>
        </h1>

        <p className="mt-4 sm:mt-6 mx-auto max-w-2xl text-base text-slate-300 font-normal leading-relaxed sm:text-lg md:text-xl px-1">
          The campus startup competition at {eventData.collegeFull}. Pitch your startup, receive direct jury feedback, and get an accelerated path to the national stage.
        </p>

        {/* Buttons Row */}
        <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
            className="w-full sm:w-auto !px-6 !py-3.5 font-semibold text-sm sm:text-base rounded-md text-center justify-center"
          >
            Step 1: Register on Eureka! →
          </Button>
          <Button
            href={eventData.startupSubmissionUrl}
            external={true}
            variant="secondary-on-dark"
            className="w-full sm:w-auto !px-6 !py-3.5 font-medium text-sm sm:text-base rounded-md text-center justify-center"
          >
            Step 2: Submit Our Form
          </Button>
        </div>

        {/* Embedded Workspace Mockup Card */}
        <div className="mt-10 sm:mt-14 mx-auto max-w-4xl rounded-xl border border-hairline/40 bg-canvas text-ink text-left shadow-mockup overflow-hidden">
          {/* Mockup Toolbar Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-hairline bg-surface p-3.5 sm:px-5 sm:py-3 text-xs text-charcoal">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-primary text-[0.65rem] font-bold text-white">
                N
              </span>
              <span className="font-semibold text-ink text-xs sm:text-sm truncate">Eureka! 2026 Registration Hub</span>
              <span className="hidden xs:inline-block rounded bg-tint-lavender px-2 py-0.5 font-bold text-primary text-[0.65rem] sm:text-[0.7rem] shrink-0">
                ITSEC
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-steel text-[0.75rem] sm:text-xs">
              <span className="flex items-center gap-1.5">NEC Code: <NecId size="sm" /></span>
              <span className="text-slate font-medium">Deadline: {eventData.deadlines.eurekaRegistration}</span>
            </div>
          </div>

          {/* Mockup Kanban Board */}
          <div className="grid gap-3.5 p-4 sm:p-6 md:grid-cols-3 bg-surface-soft">
            {/* Column 1 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-2.5">
                <span className="rounded bg-tint-lavender px-2 py-0.5 text-[0.65rem] font-bold text-primary">
                  01 / MANDATORY STEP
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 1</span>
              </div>
              <h4 className="font-semibold text-ink text-sm sm:text-base">Eureka! Portal Registration</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Register team on official portal and input NEC Code:
              </p>
              <div className="mt-3 pt-2.5 border-t border-hairline-soft flex items-center justify-between text-xs">
                <NecId size="sm" />
                <a href={eventData.eurekaUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                  Open Site →
                </a>
              </div>
            </div>

            {/* Column 2 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-2.5">
                <span className="rounded bg-tint-peach px-2 py-0.5 text-[0.65rem] font-bold text-[#793400]">
                  02 / GET TEAM ID
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 2</span>
              </div>
              <h4 className="font-semibold text-ink text-sm sm:text-base">Copy Your Eureka! Team ID</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Received on dashboard & confirmation email:
              </p>
              <div className="mt-3 pt-2.5 border-t border-hairline-soft">
                <code className="rounded bg-surface px-2 py-1 text-xs font-mono font-bold text-ink inline-block">
                  EUR-2026-XXXX
                </code>
              </div>
            </div>

            {/* Column 3 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-2.5">
                <span className="rounded bg-tint-mint px-2 py-0.5 text-[0.65rem] font-bold text-[#1aae39]">
                  03 / SUBMISSION
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 3</span>
              </div>
              <h4 className="font-semibold text-ink text-sm sm:text-base">Submit Campus Form</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Submit team ID to qualify for live pitching:
              </p>
              <div className="mt-3 pt-2.5 border-t border-hairline-soft">
                <a href={eventData.startupSubmissionUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline text-xs">
                  Fill Submission Form →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-400">
          <span>{eventData.collegeFull}</span>
          <span className="hidden sm:inline">•</span>
          <span>Pitch Duration: {eventData.pitchDuration.label}</span>
          <span className="hidden sm:inline">•</span>
          <a
            href={eventData.orgRegistrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-pressed hover:underline font-medium"
          >
            E-Cell ITSEC Registration →
          </a>
        </div>
      </div>
    </section>
  )
}





