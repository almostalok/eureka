import { useState } from 'react'
import { eventData } from '../data/eventData'
import { NecId } from './ui/NecId'

const faqs = [
  {
    question: 'I am a total beginner. What are the exact steps to register?',
    answer: (
      <span>
        1. Go to the official Eureka! portal and register your team using our NEC Code{' '}
        <NecId size="sm" className="inline-flex my-1" />. <br />
        2. Copy your generated Eureka! Team ID (<code className="font-mono text-primary font-bold">EUR-2026-XXXX</code>). <br />
        3. Fill out the E-Cell ITSEC submission form with your Eureka! Team ID.
      </span>
    ),
  },
  {
    question: 'What is the NEC Referral Code and why must I enter it?',
    answer: `The NEC Code (${eventData.necId}) connects your startup registration on the national Eureka! platform directly with ${eventData.organizer} at ${eventData.college}. Without entering this code, your team will not be tagged for our campus pitching event.`,
  },
  {
    question: 'Where do I find my Eureka! Team ID after registering on Eureka?',
    answer: 'Your Eureka! Team ID is displayed immediately on the screen upon completing your registration on the Eureka! portal. It is also sent to your registered email address.',
  },
  {
    question: 'Is there any registration fee?',
    answer: 'No. Registration is 100% free for all student founders and startup teams.',
  },
  {
    question: 'Can solo founders or idea-stage teams participate?',
    answer: `Yes. Teams ranging from ${eventData.teamSize.min} to ${eventData.teamSize.max} members can participate. You do not need a registered company—idea-stage ventures are welcome.`,
  },
  {
    question: 'What is the live pitching format at ITSEC?',
    answer: `Each team gets ${eventData.pitchDuration.pitch} minutes to present their pitch deck followed by ${eventData.pitchDuration.qa} minutes of direct Q&A with the jury panel.`,
  },
  {
    question: 'What are the key deadlines I should remember?',
    answer: `Eureka! registration with NEC Code deadline is ${eventData.deadlines.eurekaRegistration}. Campus pitch day is scheduled for ${eventData.deadlines.pitching}.`,
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-surface border-b border-hairline px-4 py-12 sm:px-6 sm:py-16 md:px-12 md:py-24 lg:px-20 text-ink">
      <div className="mx-auto max-w-3xl mb-8 sm:mb-10 text-center md:text-left">
        <span className="rounded-full bg-tint-sky px-3 py-1 text-xs font-bold text-navy">
          Questions & Answers
        </span>
        <h2 className="mt-3 font-sans text-2.5xl sm:text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="mx-auto max-w-3xl divide-y divide-hairline border border-hairline rounded-xl bg-canvas p-4 sm:p-6 shadow-xs">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <div key={i} className="py-3.5 sm:py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-3 text-left font-semibold text-ink hover:text-primary transition-colors py-1"
                aria-expanded={isOpen}
              >
                <span className="text-sm sm:text-base md:text-lg leading-snug">{faq.question}</span>
                <span className="shrink-0 font-mono text-base font-bold text-primary">
                  {isOpen ? '—' : '+'}
                </span>
              </button>
              {isOpen && (
                <div className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-slate font-sans border-t border-hairline-soft pt-2.5">
                  {faq.answer}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}





