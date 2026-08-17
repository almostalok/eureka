import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white px-6 py-16 md:px-12 md:py-24 lg:py-28 text-center">
      {/* Decorative Notion Sticky-Note Dots & Mesh Wires */}
      <div className="pointer-events-none absolute left-10 top-16 h-3.5 w-3.5 rounded-full bg-tint-peach opacity-80" />
      <div className="pointer-events-none absolute right-16 top-20 h-4 w-4 rounded-full bg-tint-lavender opacity-80" />
      <div className="pointer-events-none absolute left-1/4 bottom-36 h-3 w-3 rounded-full bg-tint-mint opacity-80" />
      <div className="pointer-events-none absolute right-1/4 top-32 h-3.5 w-3.5 rounded-full bg-tint-yellow opacity-80" />
      
      {/* Subtle Mesh Line SVG */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full opacity-10" fill="none" stroke="currentColor">
        <path d="M-100 100 C 300 0, 600 300, 1200 100" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M0 400 C 400 200, 800 500, 1400 300" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>

      <div className="relative mx-auto max-w-content">
        {/* Top Tag Promo Strip */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy-mid/80 px-4 py-1.5 text-xs font-medium text-slate-200">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span>{eventData.organizer} · {eventData.eventName} Pitching Competition</span>
        </div>

        {/* Notion Hero Headline (Notion-Sans 80px / 56px, tight leading) */}
        <h1 className="mt-8 mx-auto max-w-4xl font-sans text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Pitch your startup to <span className="text-primary font-bold">Eureka! 2026</span>
        </h1>

        <p className="mt-6 mx-auto max-w-2xl text-lg text-slate-300 font-normal leading-relaxed md:text-xl">
          The campus startup competition at {eventData.collegeFull}. Pitch your startup, receive direct jury feedback, and get an accelerated path to the national stage.
        </p>

        {/* Buttons Row (Signature Notion Purple + Outlined White) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
            className="!px-6 !py-3 font-medium text-base rounded-md"
          >
            Step 1: Register on Eureka! →
          </Button>
          <Button
            href={eventData.startupSubmissionUrl}
            external={true}
            variant="secondary-on-dark"
            className="!px-6 !py-3 font-medium text-base rounded-md"
          >
            Step 2: Submit Our Form
          </Button>
        </div>

        {/* Embedded Workspace Mockup Card (Notion Hero Signature Card) */}
        <div className="mt-14 mx-auto max-w-4xl rounded-xl border border-hairline/40 bg-canvas text-ink text-left shadow-mockup overflow-hidden">
          {/* Mockup Toolbar Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-surface px-5 py-3 text-xs text-charcoal">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-primary text-[0.65rem] font-bold text-white">
                N
              </span>
              <span className="font-semibold text-ink">Eureka! 2026 Registration Hub</span>
              <span className="rounded bg-tint-lavender px-2 py-0.5 font-bold text-primary text-[0.7rem]">
                E-Cell ITSEC
              </span>
            </div>
            <div className="flex items-center gap-4 text-steel">
              <span>NEC Referral Code: <NecId size="sm" /></span>
              <span className="hidden sm:inline">Deadline: {eventData.deadlines.eurekaRegistration}</span>
            </div>
          </div>

          {/* Mockup Kanban Board */}
          <div className="grid gap-4 p-5 sm:p-6 md:grid-cols-3 bg-surface-soft">
            {/* Column 1 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="rounded bg-tint-lavender px-2 py-0.5 text-xs font-bold text-primary">
                  01 / MANDATORY FIRST STEP
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 1</span>
              </div>
              <h4 className="font-semibold text-ink text-base">Eureka! Portal Registration</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Register team on official portal and input NEC Code:
              </p>
              <div className="mt-3 pt-2 border-t border-hairline-soft flex items-center justify-between text-xs">
                <NecId size="sm" />
                <a href={eventData.eurekaUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
                  Open Site →
                </a>
              </div>
            </div>

            {/* Column 2 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="rounded bg-tint-peach px-2 py-0.5 text-xs font-bold text-[#793400]">
                  02 / GET TEAM ID
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 2</span>
              </div>
              <h4 className="font-semibold text-ink text-base">Copy Your Eureka! Team ID</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Received on dashboard & confirmation email:
              </p>
              <div className="mt-3 pt-2 border-t border-hairline-soft">
                <code className="rounded bg-surface px-2 py-1 text-xs font-mono font-bold text-ink">
                  EUR-2026-XXXX
                </code>
              </div>
            </div>

            {/* Column 3 */}
            <div className="rounded-lg border border-hairline bg-canvas p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <span className="rounded bg-tint-mint px-2 py-0.5 text-xs font-bold text-[#1aae39]">
                  03 / FINAL SUBMISSION
                </span>
                <span className="text-[0.7rem] text-steel font-mono">Step 3</span>
              </div>
              <h4 className="font-semibold text-ink text-base">Submit Campus Form</h4>
              <p className="mt-1.5 text-xs text-slate leading-relaxed">
                Submit team ID to qualify for live pitching:
              </p>
              <div className="mt-3 pt-2 border-t border-hairline-soft">
                <a href={eventData.startupSubmissionUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline text-xs">
                  Fill Submission Form →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <span>{eventData.collegeFull}</span>
          <span>•</span>
          <span>Pitch Duration: {eventData.pitchDuration.label}</span>
          <span>•</span>
          <a
            href={eventData.orgRegistrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-pressed hover:underline"
          >
            E-Cell ITSEC Registration →
          </a>
        </div>
      </div>
    </section>
  )
}




