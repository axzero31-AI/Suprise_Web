import { useRef, useState } from 'react'
import { Music2, Pause, Play, Volume2 } from 'lucide-react'

export default function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState('')

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      setNotice('')
      return
    }

    try {
      await audio.play()
      setPlaying(true)
      setNotice('')
    } catch {
      setNotice('Tambahkan berkas thank-you.mp3 ke public/assets/music/')
    }
  }

  return (
    <div className="music-control-wrap">
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}assets/music/thank-you.mp3`} loop preload="none" onEnded={() => setPlaying(false)} onError={() => setPlaying(false)} />
      <button className={`music-control ${playing ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Jeda musik' : 'Putar musik'} title={playing ? 'Jeda musik' : 'Putar musik'}>
        <span className="music-icon">{playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}</span>
        <span className="music-label">{playing ? 'Sedang diputar' : 'Musik kenangan'}</span>
        {playing ? <span className="equalizer"><i /><i /><i /></span> : <Music2 size={14} />}
        <Volume2 className="music-volume" size={14} />
      </button>
      {notice && <span className="music-notice" role="status">{notice}</span>}
    </div>
  )
}
