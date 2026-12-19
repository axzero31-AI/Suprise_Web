import { useEffect, useRef, useState } from 'react'
import { Check, Heart } from 'lucide-react'
import { useMusic } from './MusicPlayer'
import { enableTypingSound } from './TypewriterText'

const correctBirthDate = '090106'

export default function BirthdayGate({ onSuccess }) {
  const { startMusic } = useMusic()
  const [birthInput, setBirthInput] = useState('')
  const [birthError, setBirthError] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const successTimerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(successTimerRef.current), [])

  const addDigit = (digit) => {
    if (isSuccess) return
    setBirthInput((value) => value.length < 6 ? `${value}${digit}` : value)
    setBirthError(false)
  }

  const submitBirthDate = () => {
    if (isSuccess || birthInput.length !== 6) return

    if (birthInput !== correctBirthDate) {
      setBirthInput('')
      setBirthError(true)
      return
    }

    setBirthError(false)
    setIsSuccess(true)
    setShowConfetti(true)
    enableTypingSound()
    void startMusic()
    successTimerRef.current = window.setTimeout(onSuccess, 1250)
  }

  const clearBirthDate = () => {
    if (isSuccess) return
    setBirthInput('')
    setBirthError(false)
  }

  return (
    <main className="journey-shell birthday-gate-shell">
      <div className="birthday-ambience" aria-hidden="true">
        <span>✦</span><span>♡</span><span>✿</span><span>✧</span><span>♡</span><span>✦</span>
      </div>
      {showConfetti && (
        <div className="journey-confetti birthday-confetti" aria-hidden="true">
          {Array.from({ length: 42 }, (_, index) => {
            const angle = (index / 42) * Math.PI * 2
            const distance = 115 + (index % 6) * 28
            return (
              <span
                key={index}
                style={{
                  '--burst-x': `${Math.cos(angle) * distance}px`,
                  '--burst-y': `${Math.sin(angle) * distance}px`,
                  '--burst-delay': `${(index % 7) * 18}ms`,
                  '--burst-rotate': `${index * 43}deg`,
                }}
              >
                {['✦', '♡', '✿', '•', '★'][index % 5]}
              </span>
            )
          })}
        </div>
      )}
      <section className={`birthday-gate-card ${isSuccess ? 'is-success' : ''}`} aria-labelledby="birthday-gate-title">
        <span className="birthday-gate-heart" aria-hidden="true">
          <Heart size={20} />
        </span>
        <div className={`birthday-lock ${birthError ? 'has-error' : ''}`}>
          <span className="journey-kicker">SATU PERTANYAAN KECIL</span>
          <h1 id="birthday-gate-title" className="journey-script">Kapan tanggal<br />lahirmu?</h1>
          <p className="birthday-lock-hint">Masukkan 6 angka dalam format DDMMYY.</p>
          <div className="birthday-digits" aria-label={`${birthInput.length} dari 6 angka telah dimasukkan`}>
            {Array.from({ length: 6 }, (_, index) => (
              <span className={index < birthInput.length ? 'is-filled' : ''} key={index} />
            ))}
          </div>
          <div className="birthday-keypad" aria-label="Keypad tanggal lahir">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button key={digit} onClick={() => addDigit(digit)} aria-label={`Angka ${digit}`} disabled={isSuccess}>
                {digit}
              </button>
            ))}
            <button className="birthday-key-clear" onClick={clearBirthDate} aria-label="Hapus semua angka" disabled={isSuccess}>
              ×
            </button>
            <button onClick={() => addDigit('0')} aria-label="Angka 0" disabled={isSuccess}>0</button>
            <button
              className="birthday-key-submit"
              onClick={submitBirthDate}
              disabled={birthInput.length !== 6 || isSuccess}
              aria-label="Periksa tanggal lahir"
            >
              <Check size={19} />
            </button>
          </div>
          <p className={`birthday-feedback ${birthError ? 'has-error' : ''}`} aria-live="polite">
            {birthError ? 'Belum tepat, coba lagi ya.' : isSuccess ? 'Benar! Surprise-nya terbuka…' : ' '}
          </p>
        </div>
      </section>
    </main>
  )
}
