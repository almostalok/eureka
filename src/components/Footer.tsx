import { eventData } from '../data/eventData'

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas px-4 py-8 sm:px-6 sm:py-12 md:px-12 md:py-16 text-charcoal text-sm">
      <div className="mx-auto max-w-content flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <img
            src={eventData.logo.src}
            alt={eventData.logo.alt}
            className="h-8 w-auto"
          />
          <div>
            <p className="font-semibold text-ink">{eventData.organizer}</p>
            <p className="text-xs text-steel">{eventData.collegeFull}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-steel">
          <a href={eventData.eurekaUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            Official Eureka! Portal
          </a>
          <a href={eventData.startupSubmissionUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            Internal Submission Form
          </a>
          <a href={eventData.orgRegistrationUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
            E-Cell ITSEC Registration
          </a>
        </div>

        <div className="text-xs text-steel text-center md:text-right font-mono">
          © 2026 {eventData.organizer}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

