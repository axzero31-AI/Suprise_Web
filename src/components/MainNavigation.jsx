import { Heart, Menu, X } from 'lucide-react'
import MusicPlayer from './MusicPlayer'

export default function MainNavigation({ menuOpen, onMenuToggle, onNavigate }) {
  return (
    <header className="site-header">
      <nav className="nav-inner" aria-label="Navigasi utama">
        <button className="brand nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="brand-mark"><Heart size={15} fill="currentColor" /></span>
          <span>untuk Uun</span>
        </button>
        <div className={`nav-links ${menuOpen ? 'nav-links-open' : ''}`}>
          <button onClick={() => onNavigate('home')}>Beranda</button>
          <button onClick={() => onNavigate('memories')}>Kenangan</button>
          <button onClick={() => onNavigate('gallery')}>Galeri</button>
          <button onClick={() => onNavigate('letter')}>Pesan terima kasih</button>
        </div>
        <div className="nav-actions">
          <MusicPlayer />
          <button className="mobile-menu-button" onClick={onMenuToggle} aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
