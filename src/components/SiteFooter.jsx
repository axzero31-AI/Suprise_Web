import { Heart } from 'lucide-react'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="brand footer-brand" href="#home"><span className="brand-mark"><Heart size={14} fill="currentColor" /></span><span>untuk Uun</span></a>
      <p>Halaman kecil untuk mengingat semua kebaikanmu.</p>
      <span className="footer-copyright">DENGAN RASA SYUKUR ♡</span>
    </footer>
  )
}
