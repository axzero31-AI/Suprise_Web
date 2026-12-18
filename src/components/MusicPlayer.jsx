import { createContext, useContext, useRef, useState } from 'react'
import { Music2, Pause, Play, Volume2 } from 'lucide-react'

const MusicContext = createContext(null)

export function MusicProvider({ children }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState('')

  const startMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    try {
      await audio.play()
      setPlaying(true)
      setNotice('')
    } catch {
      setPlaying(false)
      setNotice('Musik belum dapat diputar. Coba muat ulang halaman.')
    }
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
      setNotice('')
      return
    }

    await startMusic()
  }

  const stopMusic = () => {
    const audio = audioRef.current
    if (!audio) return

    audio.pause()
    audio.currentTime = 0
    setPlaying(false)
    setNotice('')
  }

  const handleAudioError = () => {
    setPlaying(false)
    setNotice('Musik belum dapat dimuat. Coba muat ulang halaman.')
  }

  return (
    <MusicContext.Provider value={{ playing, notice, startMusic, stopMusic, toggleMusic }}>
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}assets/music/thank-you.mp3`}
        loop
        preload="none"
        onEnded={() => setPlaying(false)}
        onError={handleAudioError}
      />
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const music = useContext(MusicContext)
  if (!music) throw new Error('useMusic must be used within a MusicProvider')
  return music
}

export default function MusicPlayer() {
  const { playing, notice, toggleMusic } = useMusic()

  return (
    <div className="music-control-wrap">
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
