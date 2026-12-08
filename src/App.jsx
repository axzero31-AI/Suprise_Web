import { useState } from 'react'
import EnvelopeIntro from './components/EnvelopeIntro'
import ThankYouJourney from './components/ThankYouJourney'

function App() {
  const [unlocked, setUnlocked] = useState(false)

  const enterWebsite = () => {
    setUnlocked(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const restartJourney = () => {
    setUnlocked(false)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return unlocked
    ? <ThankYouJourney onRestart={restartJourney} />
    : <EnvelopeIntro onEnter={enterWebsite} />
}

export default App
