import { useCallback, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Heart, QrCode, Sparkles, Stars } from 'lucide-react'
import ShareQrDialog from './ShareQrDialog'

export default function EnvelopeIntro({ onEnter }) {
  const sceneRef = useRef(null)
  const flapRef = useRef(null)
  const letterRef = useRef(null)
  const sealRef = useRef(null)
  const [phase, setPhase] = useState('closed')
  const [showShareQr, setShowShareQr] = useState(false)
  const busy = phase === 'opening'
  const closeShareQr = useCallback(() => setShowShareQr(false), [])

  const openEnvelope = () => {
    if (phase !== 'closed') return
    setPhase('opening')

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: onEnter,
      })

      timeline
        .to(sealRef.current, {
          scale: 1.8,
          rotation: 22,
          opacity: 0,
          duration: 0.38,
          ease: 'back.in(1.8)',
        })
        .to(flapRef.current, {
          rotateX: -180,
          duration: 0.8,
          ease: 'power2.inOut',
        }, '-=0.04')
        .to(letterRef.current, {
          y: -112,
          scale: 1.02,
          duration: 1.05,
          ease: 'power3.out',
        }, '-=0.18')
        .fromTo('.burst-heart',
          { opacity: 0, y: 12, scale: 0.25, rotation: -20 },
          { opacity: 1, y: -65, scale: 1, rotation: 15, stagger: 0.06, duration: 0.75, ease: 'back.out(2)' },
          '-=0.75',
        )
        .to('.burst-heart', { opacity: 0, y: -100, duration: 0.75, stagger: 0.035 }, '-=0.1')
    }, sceneRef)

    return () => context.revert()
  }

  return (
    <main ref={sceneRef} className="intro-screen romantic-bg">
      <div className="intro-orb intro-orb-a" />
      <div className="intro-orb intro-orb-b" />
      <div className="intro-grain" />

      <header className="intro-topbar">
        <a className="brand" href="#top" aria-label="Untuk Uun">
          <span className="brand-mark"><Heart size={15} fill="currentColor" /></span>
          <span>untuk Uun</span>
        </a>
        <span className="topbar-note">SEBUAH CATATAN KECIL UNTUKMU</span>
      </header>

      <section className="intro-center" id="top">
        <div className="intro-eyebrow"><Sparkles size={14} /> SEBUAH UCAPAN TERIMA KASIH <Heart size={12} fill="currentColor" /></div>
        <h1 className="intro-heading">Ada banyak hal<br /><em>yang ingin kusyukuri.</em></h1>
        <p className="intro-copy">Khusus untukmu, Uun — sebuah catatan kecil untuk semua hal baik yang kamu bawa.</p>

        <div className={`envelope-stage ${phase === 'revealed' ? 'is-revealed' : ''}`}>
          <div className="envelope-halo" />
          <div className="burst-heart burst-one"><Heart size={19} fill="currentColor" /></div>
          <div className="burst-heart burst-two"><Sparkles size={22} /></div>
          <div className="burst-heart burst-three"><Heart size={15} fill="currentColor" /></div>
          <div className="burst-heart burst-four"><Stars size={21} /></div>
          <div className="burst-heart burst-five"><Heart size={17} fill="currentColor" /></div>

          <div className="envelope-3d">
            <div className="envelope-back" />
            <article ref={letterRef} className="envelope-paper">
              <div className="paper-border">
                <Heart size={21} fill="currentColor" />
                <span className="paper-kicker">DARI HATI, UNTUKMU</span>
                <h2>Terima kasih, Uun.</h2>
                <div className="paper-rule"><span>♡</span></div>
                <p>Untuk waktu, tawa, perhatian, dan kebaikan-kebaikan kecilmu yang membuat banyak hari terasa lebih berarti.</p>
                <span className="paper-sign">Dengan rasa syukur ♡</span>
              </div>
            </article>
            <div className="envelope-front-left" />
            <div className="envelope-front-right" />
            <div className="envelope-front-bottom" />
            <div ref={flapRef} className="envelope-flap" />
            {phase === 'closed' || phase === 'opening' ? (
              <button ref={sealRef} className="wax-seal" onClick={openEnvelope} disabled={busy} aria-label="Buka amplop">
                <Heart size={28} fill="white" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="intro-action-area">
          {phase === 'closed' && (
            <div className="intro-action-buttons">
              <button className="pill-button primary-button" onClick={openEnvelope}>
                Buka suratmu <Heart size={16} fill="currentColor" />
              </button>
              <button className="pill-button share-qr-trigger" onClick={() => setShowShareQr(true)}>
                <QrCode size={16} /> Bagikan QR
              </button>
            </div>
          )}
          {phase === 'closed' && <p className="intro-hint">Ketuk segel hati untuk membuka catatan kecilmu</p>}
          {phase === 'opening' && <p className="opening-hint">Sebentar, ada sesuatu untukmu…</p>}
        </div>
      </section>

      <footer className="intro-footer"><span>DITULIS DENGAN</span><Heart size={12} fill="currentColor" /><span>RASA SYUKUR, KHUSUS UNTUKMU</span></footer>
      {showShareQr && <ShareQrDialog onClose={closeShareQr} />}
    </main>
  )
}
