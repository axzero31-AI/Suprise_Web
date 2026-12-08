import { Heart, Mail } from 'lucide-react'

export default function LetterSection({ onOpenLetter }) {
  return (
    <section id="letter" className="section letter-section section-pad">
      <div className="letter-layout">
        <div className="letter-side-copy reveal">
          <span className="section-eyebrow">BAB TIGA · SEPESAN TERIMA KASIH</span>
          <h2 className="display-title">Beberapa kata<br />penuh <em>rasa syukur.</em></h2>
          <p>Tak semua kebaikan mudah dibalas dengan kata-kata. Tapi aku ingin mencoba menyampaikan betapa berartinya semua hal baik darimu.</p>
          <button className="pill-button primary-button" onClick={onOpenLetter}>Baca pesanku <Mail size={16} /></button>
        </div>
        <div className="letter-preview reveal">
          <div className="letter-preview-top"><span>SEBUAH CATATAN UNTUKMU</span><Heart size={18} fill="currentColor" /></div>
          <div className="letter-preview-body">
            <span className="letter-date">UNTUK UUN, DENGAN RASA SYUKUR</span>
            <h3 className="script-title">Terima kasih,</h3>
            <p>“Terima kasih untuk hal-hal baik yang kamu lakukan, bahkan yang mungkin tak pernah kamu sadari.”</p>
            <span className="letter-preview-sign">dengan tulus ♡</span>
          </div>
          <div className="letter-stamp"><Heart size={24} fill="currentColor" /></div>
        </div>
      </div>
    </section>
  )
}
