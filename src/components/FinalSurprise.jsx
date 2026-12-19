import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Gift, Heart, Sparkles, Stars } from 'lucide-react'
import TypewriterText from './TypewriterText'

export default function FinalSurprise() {
  const [revealed, setRevealed] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (!revealed || !sectionRef.current) return undefined

    const context = gsap.context(() => {
      gsap.fromTo('.final-message',
        { opacity: 0, y: 22, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.6)' },
      )
      gsap.fromTo('.final-heart',
        { scale: 0.3, opacity: 0, y: 12 },
        { scale: 1, opacity: 1, y: -45, stagger: 0.08, duration: 0.8, ease: 'back.out(2)' },
      )
    }, sectionRef)

    return () => context.revert()
  }, [revealed])

  return (
    <section ref={sectionRef} id="surprise" className="final-section section-pad">
      <div className="final-inner reveal">
        <div className="final-sparkle final-sparkle-a"><Sparkles size={20} /></div>
        <div className="final-sparkle final-sparkle-b"><Stars size={24} /></div>
        <span className="section-eyebrow">SATU PESAN TERAKHIR</span>
        <div className="final-heart-main"><Heart size={42} fill="currentColor" /></div>
        <h2 className="display-title">Satu hal yang tak ingin<br /><em>lupa kusampaikan.</em></h2>
        <p>Untuk setiap dukungan, tawa, perhatian, dan kebaikan yang kamu bagikan — terima kasih sudah menjadi dirimu sendiri.</p>
        {!revealed ? (
          <button className="pill-button primary-button" onClick={() => setRevealed(true)}>Buka pesan terakhir <Gift size={16} /></button>
        ) : (
          <div className="final-message">
            <div className="final-hearts-row"><Heart className="final-heart" size={18} fill="currentColor" /><Heart className="final-heart" size={26} fill="currentColor" /><Heart className="final-heart" size={16} fill="currentColor" /></div>
            <h3>Terima kasih untuk semuanya, Uun.</h3>
            <TypewriterText as="p" speed={55}>
              Kehadiranmu membuat banyak hal terasa lebih baik. Semoga kebaikan yang kamu berikan kembali kepadamu berkali-kali lipat. ♡
            </TypewriterText>
            <span>CATATAN KECIL, RASA SYUKUR YANG BESAR.</span>
          </div>
        )}
      </div>
    </section>
  )
}
