import { useState } from 'react'
import TypewriterText from './TypewriterText'

const moods = [
  { emoji: '☀️', label: 'Kehadiranmu', message: 'Terima kasih sudah hadir dan membuat banyak hari terasa lebih hangat.' },
  { emoji: '💬', label: 'Obrolan kita', message: 'Terima kasih untuk setiap cerita dan waktu yang kamu luangkan.' },
  { emoji: '🌷', label: 'Kebaikanmu', message: 'Hal baik yang kamu lakukan tidak pernah luput dari rasa syukurku.' },
  { emoji: '♡', label: 'Dirimu', message: 'Terima kasih sudah menjadi dirimu sendiri, Uun.' },
]

export default function LoveStrip() {
  const [selectedMood, setSelectedMood] = useState(null)

  return (
    <section className="love-strip mood-strip" aria-label="Pilih hal untuk disyukuri">
      <span className="mood-prompt">Hari ini, aku ingin berterima kasih untuk...</span>
      <div className="mood-options">
        {moods.map((mood) => (
          <button
            key={mood.label}
            className={`mood-button ${selectedMood?.label === mood.label ? 'is-selected' : ''}`}
            onClick={() => setSelectedMood(mood)}
            aria-pressed={selectedMood?.label === mood.label}
          >
            <span aria-hidden="true">{mood.emoji}</span>
            {mood.label}
          </button>
        ))}
      </div>
      <p className="mood-message" aria-live="polite">
        <TypewriterText key={selectedMood?.label ?? 'default'} speed={55}>
          {selectedMood ? selectedMood.message : 'Pilih satu hal, ada catatan kecil untukmu ♡'}
        </TypewriterText>
      </p>
    </section>
  )
}
