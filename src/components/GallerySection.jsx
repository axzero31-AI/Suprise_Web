import { ArrowUpRight, Camera, Heart } from 'lucide-react'
import { gallery } from '../data/content'
import SectionHeading from './SectionHeading'

export default function GallerySection({ onSelectPhoto }) {
  return (
    <section id="gallery" className="section gallery-section section-pad">
      <SectionHeading eyebrow="BAB DUA · ALBUM KENANGAN" title="Hal-hal kecil " highlight="yang ingin kusimpan." description="Ganti ilustrasi contoh ini dengan foto-foto kenangan kalian. Setiap gambar menyimpan alasan untuk berterima kasih." />
      <div className="gallery-grid">
        {gallery.map((item, index) => (
          <button className={`gallery-card gallery-card-${index + 1} reveal`} key={item.src} onClick={() => onSelectPhoto(item)}>
            <div className="gallery-image-wrap"><img src={item.src} alt={item.alt} loading="lazy" /><span className="gallery-zoom"><ArrowUpRight size={18} /></span></div>
            <div className="gallery-meta"><span>{item.tag}</span><Heart size={14} fill="currentColor" /></div>
            <h3>{item.caption}</h3>
          </button>
        ))}
      </div>
      <div className="gallery-tip reveal"><Camera size={17} /><span>Tips: tambahkan foto kalian ke <code>public/assets/images/</code>, lalu ubah daftarnya di <code>src/data/content.js</code>.</span></div>
    </section>
  )
}
