import { eventData } from '../data/eventData'
import { NecId } from './ui/NecId'

const milestones = [
  {
    date: '20 AUGUST 2026',
    phase: 'PHASE 01',
    title: 'Eureka! Portal Registration Deadline',
    status: 'ACTIVE NOW',
    statusTag: 'bg-[#5645d4] text-white',
    description: 'Register on the official Eureka! portal and enter our official NEC Referral Code:',
    action: (
      <div className="mt-3 flex items-center gap-2">
        <NecId size="sm" />
      </div>
    ),
    active: true,
  },
  {
    date: '22 AUGUST 2026',
    phase: 'PHASE 02',
    title: 'E-Cell ITSEC Form Submission Deadline',
    status: 'UPCOMING',
    statusTag: 'bg-tint-peach text-[#793400]',
    description: 'Submit your generated Eureka! Team ID (EUR-2026-XXXX) in our campus registration form.',
    action: (
      <a
        href={eventData.startupSubmissionUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 text-xs font-mono font-semibold text-primary hover:underline"
      >
        Submit Eureka Team ID Form →
      </a>
    ),
    active: false,
  },
  {
    date: '27 AUGUST 2026',
    phase: 'PHASE 03',
    title: 'Campus Pitching Competition Day',
    status: 'LIVE PITCH',
    statusTag: 'bg-tint-lavender text-primary',
    description: `Present your 2-minute pitch + 3-minute Q&A in front of the jury panel at ${eventData.college}.`,
    action: null,
    active: false,
  },
  {
    date: '29 AUGUST 2026',
    phase: 'PHASE 04',
    title: 'Selection & Eureka! Zonal Advancement',
    status: 'RESULTS & ZONALS',
    statusTag: 'bg-tint-mint text-[#1aae39]',
    description: 'Top campus startups move forward directly to the Eureka! Zonal Round.',
    action: null,
    active: false,
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="bg-canvas border-b border-hairline px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:px-20 text-ink">
      <div className="mx-auto max-w-3xl mb-8 sm:mb-12 text-center md:text-left">
        <span className="rounded-full bg-tint-mint px-3 py-1 text-xs font-bold text-[#1aae39]">
          Event Schedule
        </span>
        <h2 className="mt-3 font-sans text-2.5xl sm:text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          Competition Timeline
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate font-normal">
          Key dates for registration, internal form submission, and live campus pitching.
        </p>
      </div>

      <div className="mx-auto max-w-4xl relative">
        {/* Custom SVG Timeline Path Asset */}
        <div className="hidden md:block absolute left-8 top-12 bottom-12 w-1 z-0">
          <svg className="h-full w-12 -left-5 absolute overflow-visible" fill="none" stroke="currentColor">
            <path
              d="M 6 0 L 6 100 C 6 150, 6 200, 6 250 L 6 450 C 6 500, 6 550, 6 600"
              stroke="#5645d4"
              strokeWidth="3"
              strokeDasharray="6 6"
              className="opacity-40"
            />
          </svg>
        </div>

        <div className="space-y-6 sm:space-y-8 relative z-10">
          {milestones.map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row items-start gap-4 sm:gap-6">
              {/* Milestone Icon Node */}
              <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg border border-hairline bg-canvas shadow-card font-mono text-xs sm:text-sm font-bold text-primary">
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Milestone Content Card */}
              <div className={`w-full flex-1 rounded-xl border border-hairline p-4 sm:p-6 bg-canvas shadow-card transition-all ${
                item.active ? 'border-primary/50 ring-2 ring-primary/10' : ''
              }`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-steel">
                      {item.phase}
                    </span>
                    <span className={`rounded px-2.5 py-0.5 text-[0.65rem] sm:text-xs font-mono font-bold uppercase ${item.statusTag}`}>
                      {item.status}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.date}
                  </span>
                </div>

                <h3 className="mt-2.5 sm:mt-3 text-base sm:text-lg font-semibold text-ink md:text-xl">
                  {item.title}
                </h3>
                
                <p className="mt-1.5 text-xs sm:text-sm text-slate leading-relaxed">
                  {item.description}
                </p>

                {item.action}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}





