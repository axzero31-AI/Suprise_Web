import { Heart, X } from 'lucide-react'
import { thankYouLetter } from '../data/content'

export default function LoveLetterModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <article className="love-letter-modal" role="dialog" aria-modal="true" aria-labelledby="modal-letter-title">
        <button className="modal-close" onClick={onClose} aria-label="Tutup surat"><X size={20} /></button>
        <div className="modal-letter-icon"><Heart size={24} fill="currentColor" /></div>
        <span className="section-eyebrow">SEBUAH PESAN KHUSUS UNTUKMU</span>
        <h2 id="modal-letter-title" className="script-title">Terima kasih, Uun.</h2>
        <div className="modal-letter-copy">{thankYouLetter.split('\n').map((line, index) => line ? <p key={index}>{line}</p> : <div className="letter-space" key={index} />)}</div>
        <div className="modal-signature">Dengan rasa syukur ♡</div>
      </article>
    </div>
  )
}
