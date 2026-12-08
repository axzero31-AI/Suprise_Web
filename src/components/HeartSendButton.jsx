import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Heart } from 'lucide-react'

function FloatingHeart({ particle, onComplete }) {
  const heartRef = useRef(null)

  useEffect(() => {
    const tween = gsap.fromTo(
      heartRef.current,
      { opacity: 0, scale: 0.4, x: 0, y: 0, rotation: 0 },
      {
        opacity: 1,
        scale: particle.scale,
        x: particle.x,
        y: particle.y,
        rotation: particle.rotation,
        duration: 0.45,
        ease: 'back.out(1.8)',
        onComplete: () => {
          gsap.to(heartRef.current, {
            opacity: 0,
            y: particle.y - 48,
            duration: 0.65,
            ease: 'power1.in',
            onComplete: () => onComplete(particle.id),
          })
        },
      },
    )

    return () => tween.kill()
  }, [onComplete, particle])

  return <Heart ref={heartRef} className="heart-send-particle" size={particle.size} fill="currentColor" aria-hidden="true" />
}

export default function HeartSendButton() {
  const [count, setCount] = useState(0)
  const [particles, setParticles] = useState([])
  const particleSequence = useRef(0)

  const sendHeart = () => {
    setCount((currentCount) => currentCount + 1)
    const newParticles = Array.from({ length: 4 }, () => ({
        id: ++particleSequence.current,
        x: Math.round(Math.random() * 130 - 65),
        y: Math.round(-65 - Math.random() * 65),
        rotation: Math.round(Math.random() * 50 - 25),
        scale: 0.8 + Math.random() * 0.7,
        size: 15 + Math.round(Math.random() * 13),
      }))
    setParticles((currentParticles) => [...currentParticles, ...newParticles])
  }

  const removeParticle = useCallback((id) => {
    setParticles((currentParticles) => currentParticles.filter((particle) => particle.id !== id))
  }, [])

  return (
    <div className="heart-send-widget">
      {particles.map((particle) => (
        <FloatingHeart key={particle.id} particle={particle} onComplete={removeParticle} />
      ))}
      <button className="heart-send-button" onClick={sendHeart} aria-label={`Kirim ucapan terima kasih ke Uun${count ? `, ${count} terkirim` : ''}`}>
        <Heart size={18} fill="currentColor" />
        <span>Kirim terima kasih</span>
        <span className="heart-send-count" aria-live="polite">{count}</span>
      </button>
    </div>
  )
}
