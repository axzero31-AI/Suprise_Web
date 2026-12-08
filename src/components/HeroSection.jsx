import { ArrowDown, ArrowRight, Flower2, Heart, Mail, MapPin, Plane, Sparkles } from 'lucide-react'

export default function HeroSection({ onNavigate, onOpenLetter }) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-copy-block">
        <div className="hero-eyebrow"><Sparkles size={14} /> CATATAN KECIL PENUH SYUKUR</div>
        <h1 className="hero-title">
          <span className="hero-title-line">Terima kasih</span>
          <span className="hero-title-line">untuk semua</span>
          <span className="hero-title-line hero-title-accent">hal baik darimu. <Heart className="title-heart" size={33} fill="currentColor" /></span>
        </h1>
        <p className="hero-description">Hai, Uun. Halaman kecil ini kubuat untuk mengingatkanmu betapa berartinya kehadiranmu, perhatianmu, dan setiap momen sederhana yang pernah kita bagi.</p>
        <div className="hero-buttons">
          <button className="pill-button primary-button" onClick={() => onNavigate('memories')}>Lihat momen berharga <ArrowRight size={16} /></button>
          <button className="text-button" onClick={onOpenLetter}>Baca pesanku <Mail size={15} /></button>
        </div>
        <div className="hero-note"><span className="tiny-heart">♡</span> setiap hal baik darimu pantas dirayakan</div>
      </div>

      <div className="hero-art" aria-label="Kolase kenangan dan catatan terima kasih">
        <div className="hero-art-wash" />
        <div className="hero-sun" />
        <svg className="hero-route" viewBox="0 0 360 260" aria-hidden="true">
          <path d="M 28 186 C 92 44, 197 232, 324 65" />
        </svg>
        <div className="route-pin route-pin-start"><MapPin size={20} fill="currentColor" /><span>AWAL CERITA</span></div>
        <div className="route-pin route-pin-end"><MapPin size={20} fill="currentColor" /><span>KENANGAN</span></div>
        <Plane className="route-plane" size={18} aria-hidden="true" />
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-orbit-heart"><Heart size={27} fill="currentColor" /></div>
        <div className="hero-photo-card">
          <img src={`${import.meta.env.BASE_URL}assets/images/memory-01.svg`} alt="Ilustrasi pengganti foto kenangan" />
          <div className="photo-card-caption"><span>hal-hal yang kusyukuri</span><Heart size={14} fill="currentColor" /></div>
        </div>
        <div className="floating-sticker sticker-sparkle"><Sparkles size={24} /></div>
        <div className="floating-sticker sticker-flower"><Flower2 size={30} /></div>
        <div className="hero-side-note">MOMEN KECIL<br />RASA SYUKUR BESAR</div>
      </div>
      <button className="scroll-cue" onClick={() => onNavigate('memories')}><span>GULIR UNTUK MELIHAT KENANGAN</span><ArrowDown size={15} /></button>
    </section>
  )
}
