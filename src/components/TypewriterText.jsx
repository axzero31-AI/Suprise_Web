import { useEffect, useState } from 'react'

let typingAudioContext
let typingNoiseBuffer

function getTypingAudioContext() {
  if (typeof window === 'undefined' || !window.AudioContext) return null
  if (typingAudioContext) return typingAudioContext

  typingAudioContext = new window.AudioContext()
  typingNoiseBuffer = typingAudioContext.createBuffer(
    1,
    Math.ceil(typingAudioContext.sampleRate * 0.02),
    typingAudioContext.sampleRate,
  )

  const noise = typingNoiseBuffer.getChannelData(0)
  for (let index = 0; index < noise.length; index += 1) {
    noise[index] = Math.random() * 2 - 1
  }

  return typingAudioContext
}

export function enableTypingSound() {
  const context = getTypingAudioContext()
  if (!context || context.state !== 'suspended') return

  void context.resume().catch((error) => {
    console.error('Typing sound could not be activated.', error)
  })
}

function playTypingSound() {
  const context = getTypingAudioContext()
  if (!context || context.state !== 'running' || !typingNoiseBuffer) return

  const now = context.currentTime
  const source = context.createBufferSource()
  const filter = context.createBiquadFilter()
  const volume = context.createGain()

  source.buffer = typingNoiseBuffer
  filter.type = 'bandpass'
  filter.frequency.value = 1700 + Math.random() * 900
  volume.gain.setValueAtTime(0.055, now)
  volume.gain.exponentialRampToValueAtTime(0.001, now + 0.018)
  source.connect(filter)
  filter.connect(volume)
  volume.connect(context.destination)
  source.start(now)
  source.stop(now + 0.02)
}

export default function TypewriterText({
  children,
  as: Component = 'span',
  className = '',
  speed = 55,
  startDelay = 120,
}) {
  const text = typeof children === 'string' ? children : String(children ?? '')
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleText(text)
      return undefined
    }

    setVisibleText('')
    let characterIndex = 0
    let typeTimer
    const startTimer = window.setTimeout(() => {
      typeTimer = window.setInterval(() => {
        characterIndex += 1
        playTypingSound()
        setVisibleText(text.slice(0, characterIndex))
        if (characterIndex >= text.length) window.clearInterval(typeTimer)
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(startTimer)
      if (typeTimer) window.clearInterval(typeTimer)
    }
  }, [text, speed, startDelay])

  return (
    <Component className={`typewriter-text ${className}`}>
      {visibleText}
    </Component>
  )
}
