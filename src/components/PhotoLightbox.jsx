import { useCallback, useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function PhotoLightbox({ photo, photos, onClose, onSelectPhoto }) {
  const photoIndex = photos.findIndex((item) => item.src === photo.src)

  const showPhoto = useCallback((direction) => {
    const nextIndex = (photoIndex + direction + photos.length) % photos.length
    onSelectPhoto(photos[nextIndex])
  }, [onSelectPhoto, photoIndex, photos])

  useEffect(() => {
    const navigatePhotos = (event) => {
      if (event.key === 'ArrowLeft') showPhoto(-1)
      if (event.key === 'ArrowRight') showPhoto(1)
    }

    window.addEventListener('keydown', navigatePhotos)
    return () => window.removeEventListener('keydown', navigatePhotos)
  }, [showPhoto])

  return (
    <div className="modal-backdrop gallery-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={photo.caption}>
        <button className="modal-close" onClick={onClose} aria-label="Tutup foto"><X size={20} /></button>
        <img src={photo.src} alt={photo.alt} />
        <p>{photo.caption}</p>
        {photos.length > 1 && (
          <>
            <button className="lightbox-navigation lightbox-previous" onClick={() => showPhoto(-1)} aria-label="Foto sebelumnya">
              <ChevronLeft size={24} />
            </button>
            <button className="lightbox-navigation lightbox-next" onClick={() => showPhoto(1)} aria-label="Foto berikutnya">
              <ChevronRight size={24} />
            </button>
            <span className="lightbox-count" aria-live="polite">{photoIndex + 1} / {photos.length}</span>
          </>
        )}
      </div>
    </div>
  )
}
