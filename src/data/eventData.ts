export const eventData = {
  eventName: 'Eureka! 2026',
  organizer: 'E-Cell–ITSEC',
  college: 'I.T.S Engineering College',
  location: 'Greater Noida',
  collegeFull: 'I.T.S Engineering College · Greater Noida',
  necId: 'NEC2698038',

  eurekaUrl: 'https://www.ecell.in/eureka/',
  startupSubmissionUrl: 'https://forms.gle/SUZF48N1KR3aQuSe6',
  pitchPreparationUrl: '#pitch-preparation',
  orgRegistrationUrl: 'https://forms.gle/SUZF48N1KR3aQuSe6',

  deadlines: {
    eurekaRegistration: '20 August 2026',
    eurekaRegistrationShort: '20 AUG',
    eurekaRegistrationTimeline: '20 AUGUST',
    pitching: '27 August 2026',
    pitchingShort: '27 AUG',
    pitchingTimeline: '27 AUGUST',
    finalSubmission: '29 August 2026',
    finalSubmissionShort: '29 AUG',
    finalSubmissionTimeline: '29 AUGUST',
  },

  teamSize: { min: 1, max: 7, label: '1–7' },

  pitchDuration: {
    pitch: 2,
    qa: 3,
    total: 5,
    label: '2 + 3 MIN',
  },

  logo: {
    src: '/ecell-itsec-logo.png',
    alt: 'E-Cell–ITSEC, I.T.S Engineering College',
  },
} as const

export type EventData = typeof eventData
