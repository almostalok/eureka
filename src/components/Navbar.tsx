import { useState, useEffect } from 'react'
import { eventData } from '../data/eventData'
import { Button } from './ui/Button'
import { NecId } from './ui/NecId'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Close mobile menu on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/95 backdrop-blur-md text-ink">
      <div className="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-10 lg:px-16">
        {/* Logo */}
        <a href="#" className="flex shrink-0 items-center gap-2 sm:gap-3" onClick={closeMenu}>
          <img
            src={eventData.logo.src}
            alt={eventData.logo.alt}
            className="h-8 w-auto sm:h-9 md:h-10"
          />
        </a>

        {/* Desktop NEC Badge */}
        <div className="hidden lg:flex items-center gap-2 rounded border border-hairline bg-surface px-3 py-1 text-xs text-charcoal">
          <span className="font-mono text-steel">NEC Code:</span>
          <NecId size="sm" showCopy={true} />
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-charcoal md:flex">
          <a href="#how-it-works" className="transition-colors hover:text-primary">
            Register Guide
          </a>
          <a href="#timeline" className="transition-colors hover:text-primary">
            Timeline
          </a>
          <a href="#pitch-format" className="transition-colors hover:text-primary">
            Pitch Format
          </a>
          <a href="#faq" className="transition-colors hover:text-primary">
            FAQ
          </a>
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <Button
              href={eventData.eurekaUrl}
              external={true}
              variant="primary"
              className="text-xs sm:text-sm !py-2 !px-3 sm.py-2.5 sm.px-4"
            >
              Get Eureka Registered →
            </Button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:bg-tint-lavender/40 focus:outline-none focus:ring-2 focus:ring-primary/40 md:hidden"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed left-0 right-0 top-[57px] bottom-0 min-h-[calc(100vh-57px)] w-full bg-canvas z-[100] flex flex-col md:hidden overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 shadow-2xl">
          <div className="flex flex-col p-5 space-y-6">
            {/* Mobile NEC Code Box */}
            <div className="rounded-xl border border-hairline bg-surface p-4 shadow-xs">
              <p className="text-[0.7rem] font-mono font-bold uppercase tracking-wider text-steel mb-1.5">
                Official E-Cell ITSEC NEC Code
              </p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate">Required on Eureka portal:</span>
                <NecId size="md" />
              </div>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-1">
              <a
                href="#how-it-works"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-ink hover:bg-surface transition-colors"
              >
                <span>01. Step-by-Step Register Guide</span>
                <span className="text-steel text-sm">→</span>
              </a>
              <a
                href="#timeline"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-ink hover:bg-surface transition-colors"
              >
                <span>02. Competition Timeline</span>
                <span className="text-steel text-sm">→</span>
              </a>
              <a
                href="#pitch-format"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-ink hover:bg-surface transition-colors"
              >
                <span>03. Pitch Format (5 Min)</span>
                <span className="text-steel text-sm">→</span>
              </a>
              <a
                href="#faq"
                onClick={closeMenu}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-ink hover:bg-surface transition-colors"
              >
                <span>04. Frequently Asked Questions</span>
                <span className="text-steel text-sm">→</span>
              </a>
            </nav>

            {/* Mobile Action Buttons */}
            <div className="space-y-3 pt-2 border-t border-hairline">
              <Button
                href={eventData.eurekaUrl}
                external={true}
                variant="primary"
                className="w-full text-center justify-center !py-3 font-semibold"
              >
                Step 1: Register on Eureka! →
              </Button>
              <Button
                href={eventData.startupSubmissionUrl}
                external={true}
                variant="secondary"
                className="w-full text-center justify-center !py-3 font-medium"
              >
                Step 2: Submit ITSEC Campus Form →
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}





