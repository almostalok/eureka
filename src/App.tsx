import { JourneyFlow } from './components/JourneyFlow'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { EventStats } from './components/EventStats'
import { Benefits } from './components/Benefits'
import { Eligibility } from './components/Eligibility'
import { HowItWorks } from './components/HowItWorks'
import { RegistrationNotice } from './components/RegistrationNotice'
import { PitchFormat } from './components/PitchFormat'
import { PitchGuide } from './components/PitchGuide'
import { Timeline } from './components/Timeline'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <EventStats />
        <JourneyFlow />
        <Benefits />
        <Eligibility />
        <HowItWorks />
        <RegistrationNotice />
        <PitchFormat />
        <PitchGuide />
        <Timeline />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
