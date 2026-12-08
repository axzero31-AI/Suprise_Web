import { Heart } from 'lucide-react'
import { memories } from '../data/content'
import SectionHeading from './SectionHeading'

export default function MemoriesSection() {
  return (
    <section id="memories" className="section memories-section section-pad">
      <SectionHeading eyebrow="BAB SATU · HAL-HAL YANG KUSYUKURI" title="Momen sederhana, " highlight="arti yang besar." description="Ada banyak hal baik yang terasa biasa sampai kita berhenti sejenak untuk mengingatnya." />
      <div className="timeline">
        {memories.map((item, index) => (
          <article className="memory-item reveal" key={item.title}>
            <div className="timeline-marker"><span>{item.icon}</span></div>
            <div className="memory-card">
              <span className="memory-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="memory-number">0{index + 1}</span>
            </div>
          </article>
        ))}
      </div>
      <p className="timeline-footnote reveal">Terima kasih sudah menjadi bagian dari cerita ini. <Heart size={14} fill="currentColor" /></p>
    </section>
  )
}
