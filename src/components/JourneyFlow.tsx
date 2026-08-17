import { eventData } from '../data/eventData'

const steps = [
  {
    step: '01',
    title: 'Eureka! Portal',
    sub: 'Enter NEC Code',
    code: eventData.necId,
  },
  {
    step: '02',
    title: 'Get Team ID',
    sub: 'Receive EUR-2026-XXXX',
  },
  {
    step: '03',
    title: 'Submit Our Form',
    sub: 'Enter Eureka ID',
  },
  {
    step: '04',
    title: 'Live Pitching',
    sub: '2 Min Pitch + Q&A',
  },
]

export function JourneyFlow() {
  return (
    <section className="border-y border-brand/15 bg-gradient-to-r from-brand-soft via-white to-brand-soft px-4 py-8 sm:px-6 sm:py-10 md:px-10 lg:px-16">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <span className="text-[0.7rem] sm:text-xs font-bold uppercase tracking-widest text-brand">
              Quick Overview
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-ink">
              Your Step-by-Step Path to Pitching
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand-dark self-start sm:self-auto">
            <span>NEC Code:</span>
            <code className="font-mono text-brand-dark">{eventData.necId}</code>
          </div>
        </div>

        <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <li
              key={item.step}
              className="relative flex flex-col justify-between rounded-xl border border-brand/20 bg-white p-4 sm:p-5 shadow-xs transition-all hover:border-brand hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-brand text-xs font-bold text-white shadow-xs">
                  {item.step}
                </span>
                {i < steps.length - 1 && (
                  <span className="hidden text-xs font-bold text-brand/40 lg:inline">
                    STEP {i + 1} →
                  </span>
                )}
              </div>
              <div className="mt-3 sm:mt-4">
                <p className="font-bold text-ink text-sm sm:text-base">{item.title}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{item.sub}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}


