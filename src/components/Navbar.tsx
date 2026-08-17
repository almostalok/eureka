import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/95 backdrop-blur-md text-ink">
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-6 py-3.5 md:px-10 lg:px-16">
        <a href="#" className="flex shrink-0 items-center gap-3">
          <img
            src={eventData.logo.src}
            alt={eventData.logo.alt}
            className="h-9 w-auto md:h-10"
          />
        </a>

        <div className="hidden lg:flex items-center gap-2 rounded border border-hairline bg-surface px-3 py-1 text-xs text-charcoal">
          <span className="font-mono text-steel">NEC Code:</span>
          <NecId size="sm" showCopy={true} />
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-charcoal md:flex">
          <a href="#how-it-works" className="transition-colors hover:text-ink">
            Register Guide
          </a>
          <a href="#timeline" className="transition-colors hover:text-ink">
            Timeline
          </a>
          <a href="#pitch-format" className="transition-colors hover:text-ink">
            Pitch Format
          </a>
          <a href="#faq" className="transition-colors hover:text-ink">
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            href={eventData.eurekaUrl}
            external={true}
            variant="primary"
          >
            Get Eureka Registered →
          </Button>
        </div>
      </div>
    </header>
  )
}




