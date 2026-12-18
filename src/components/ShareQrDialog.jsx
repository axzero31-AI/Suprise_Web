import { useEffect, useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, X } from 'lucide-react'

export default function ShareQrDialog({ onClose }) {
  const [copyMessage, setCopyMessage] = useState('')
  const closeButtonRef = useRef(null)
  const shareUrl = `${window.location.origin}${window.location.pathname}`
  const isLocalAddress = ['localhost', '127.0.0.1'].includes(window.location.hostname)

  useEffect(() => {
    closeButtonRef.current?.focus()

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  const copyShareUrl = async () => {
    if (!navigator.clipboard?.writeText) {
      setCopyMessage('Salin alamat halaman secara manual dari bilah alamat browser.')
      return
    }

    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopyMessage('Tautan berhasil disalin ♡')
    } catch {
      setCopyMessage('Tautan belum bisa disalin. Salin alamat halaman ini secara manual.')
    }
  }

  return (
    <div
      className="share-qr-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section className="share-qr-dialog" role="dialog" aria-modal="true" aria-labelledby="share-qr-title">
        <button ref={closeButtonRef} className="share-qr-close" onClick={onClose} aria-label="Tutup kode QR">
          <X size={18} />
        </button>
        <span className="share-qr-kicker">SEBUAH CATATAN KECIL UNTUK UUN</span>
        <h2 id="share-qr-title">Kado kecil untuk Uun</h2>
        <p className="share-qr-copy">Pindai kode ini untuk membuka halaman dari perangkat lain.</p>
        <div className="share-qr-art" role="img" aria-label="Kode QR berbentuk hati untuk membuka halaman Terima Kasih, Uun">
          <div className="share-qr-heart-backdrop" aria-hidden="true" />
          <div className="share-qr-heart-code" aria-hidden="true">
            <QRCodeSVG value={shareUrl} size={280} level="H" includeMargin fgColor="#792d3c" bgColor="transparent" />
          </div>
          <div className="share-qr-readable-code">
            <QRCodeSVG value={shareUrl} size={180} level="H" includeMargin fgColor="#792d3c" bgColor="transparent" title="Kode QR standar untuk membuka halaman Terima Kasih, Uun" />
          </div>
        </div>
        {isLocalAddress && (
          <p className="share-qr-warning">
            Situs ini masih berjalan lokal. Publikasikan ke hosting terlebih dahulu agar kode QR bisa dibuka orang lain.
          </p>
        )}
        <button className="share-qr-copy-button" onClick={copyShareUrl}>
          <Copy size={15} /> Salin tautan
        </button>
        <p className="share-qr-status" aria-live="polite">{copyMessage}</p>
      </section>
    </div>
  )
}
