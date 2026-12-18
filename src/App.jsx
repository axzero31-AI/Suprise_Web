import { useState } from 'react'
import BirthdayGate from './components/BirthdayGate'
import EnvelopeIntro from './components/EnvelopeIntro'
import { MusicProvider, useMusic } from './components/MusicPlayer'
import ThankYouJourney from './components/ThankYouJourney'

function AppContent() {
  const { stopMusic } = useMusic()
  const [birthdayConfirmed, setBirthdayConfirmed] = useState(false)
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  const continueToEnvelope = () => {
    setBirthdayConfirmed(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const enterWebsite = () => {
    setEnvelopeOpened(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const restartJourney = () => {
    stopMusic()
    setEnvelopeOpened(false)
    setBirthdayConfirmed(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  if (!birthdayConfirmed) return <BirthdayGate onSuccess={continueToEnvelope} />
  if (!envelopeOpened) return <EnvelopeIntro onEnter={enterWebsite} />
  return <ThankYouJourney onRestart={restartJourney} />
}

function App() {
  return (
    <MusicProvider>
      <AppContent />
    </MusicProvider>
  )
}

export default App
