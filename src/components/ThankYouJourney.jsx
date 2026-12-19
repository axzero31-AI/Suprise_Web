import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowLeft, ArrowRight, Camera, Feather, Heart, Mail, RotateCcw, Sparkles, Stars } from 'lucide-react'
import MusicPlayer from './MusicPlayer'
import TypewriterText from './TypewriterText'

const photos = [
  `${import.meta.env.BASE_URL}assets/images/memory-01.svg`,
  `${import.meta.env.BASE_URL}assets/images/memory-02.svg`,
  `${import.meta.env.BASE_URL}assets/images/memory-03.svg`,
]
const memoryFaces = [
  { pair: 'heart', symbol: '♡', label: 'Bangga' },
  { pair: 'flower', symbol: '✿', label: 'Semangat' },
  { pair: 'star', symbol: '✧', label: 'Cita-Cita' },
]
const heartGameGoal = 5
const heartGameDuration = 12
const wordPuzzleAnswer = 'HEBAT'
const wordPuzzleLetters = [
  { id: 'letter-h', value: 'H' },
  { id: 'letter-e', value: 'E' },
  { id: 'letter-b', value: 'B' },
  { id: 'letter-a', value: 'A' },
  { id: 'letter-t', value: 'T' },
]
const symbolQuiz = [
  {
    prompt: 'Simbol apa yang paling cocok untuk rasa bangga dan sayang?',
    options: [{ symbol: '✿', label: 'Bunga' }, { symbol: '♡', label: 'Hati' }, { symbol: '☁', label: 'Awan' }],
    answer: 'Hati',
  },
  {
    prompt: 'Bunga kecil mengingatkanku pada semangatmu yang...',
    options: [{ symbol: '✿', label: 'Tumbuh' }, { symbol: '☂', label: 'Hujan' }, { symbol: '☾', label: 'Malam' }],
    answer: 'Tumbuh',
  },
  {
    prompt: 'Simbol apa untuk harapan baik di hari-harimu?',
    options: [{ symbol: '♡', label: 'Hati' }, { symbol: '✦', label: 'Bintang' }, { symbol: '❧', label: 'Daun' }],
    answer: 'Bintang',
  },
]

function createMemoryCards() {
  const cards = memoryFaces.flatMap((face) => [{ ...face }, { ...face }])
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]]
  }
  return cards.map((card, id) => ({ ...card, id }))
}

function createHeartTarget() {
  return {
    left: `${8 + Math.random() * 84}%`,
    top: `${16 + Math.random() * 68}%`,
  }
}

const reasons = [
  { title: 'Usahamu', text: 'Kamu tetap melangkah, meski lelah.' },
  { title: 'Semangatmu', text: 'Kamu tidak berhenti saat proses mulai berat.' },
  { title: 'Dirimu', text: 'Tenang, tulus, dan tetap berusaha jadi dirimu.' },
]
const digitalFlowers = [
  { name: 'Ketekunan', symbol: '🌷', message: 'Kamu tetap melangkah meski lelah. Aku bangga dengan usahamu.', left: '14%', top: '24%' },
  { name: 'Keberanian', symbol: '🌼', message: 'Berani maju saat gugup bukan hal kecil. Kamu sudah melakukannya.', left: '32%', top: '10%' },
  { name: 'Harapan', symbol: '🌻', message: 'Semoga langkah berikutnya membawamu semakin dekat pada impianmu.', left: '50%', top: '4%' },
  { name: 'Istirahat', symbol: '🌸', message: 'Kamu boleh berhenti sebentar untuk bernapas. Istirahat juga bagian dari perjuangan.', left: '68%', top: '10%' },
  { name: 'Dukungan', symbol: '🌹', message: 'Apa pun yang menantimu, kamu tidak sendirian. Aku akan selalu mendukungmu.', left: '86%', top: '24%' },
]
const encouragements = [
  { id: 'tired', label: 'Aku lelah', symbol: '☁', message: 'Kamu boleh istirahat. Tidak perlu menyelesaikan semuanya hari ini. Terima kasih sudah berusaha sejauh ini.' },
  { id: 'doubt', label: 'Aku ragu', symbol: '♡', message: 'Ragu bukan berarti kamu tidak mampu. Ingat, kamu sudah menyelesaikan 1/3. Satu langkah kecil lagi juga berarti.' },
  { id: 'proud', label: 'Aku berhasil', symbol: '✦', message: 'Kamu layak bangga pada dirimu sendiri. Rayakan sebentar, tarik napas, lalu lanjutkan saat siap.' },
]
const kkpMilestones = [
  { id: 'one', fraction: '1/3', title: 'Seminar Review', status: 'Selesai hari ini. Kamu sudah berani dan berhasil melewatinya.', complete: true },
  { id: 'two', fraction: '2/3', title: 'Langkah berikutnya', status: 'Jalani saat waktunya tiba, satu langkah demi satu langkah.', complete: false },
  { id: 'three', fraction: '3/3', title: 'Garis akhir', status: 'Semoga semua usahamu mengantarmu sampai ke tujuan. Aku tetap mendukungmu.', complete: false },
]
const uunPhotoMemories = [
  { id: 'seminar-1', src: `${import.meta.env.BASE_URL}images/uun-kkp-01.jpg`, alt: 'Uun membawa laptop dengan materi Seminar Review', caption: 'Satu langkah sudah terlewati' },
  { id: 'seminar-2', src: `${import.meta.env.BASE_URL}images/uun-kkp-02-v2.jpg`, alt: 'Uun mengedipkan mata sambil menunjuk laptopnya', caption: 'Bangga pada prosesmu' },
  { id: 'seminar-3', src: `${import.meta.env.BASE_URL}images/uun-kkp-03.jpg`, alt: 'Uun menunjukkan materi presentasi di laptop', caption: 'Kamu sudah berani mencoba' },
  { id: 'seminar-4', src: `${import.meta.env.BASE_URL}images/uun-kkp-04.jpg`, alt: 'Uun memegang laptop setelah seminar', caption: 'Momen yang pantas dirayakan' },
  { id: 'seminar-5', src: `${import.meta.env.BASE_URL}images/uun-kkp-05.jpg`, alt: 'Uun membawa laptop di area pelabuhan', caption: 'Semoga langkah berikutnya dimudahkan' },
  { id: 'seminar-6', src: `${import.meta.env.BASE_URL}images/uun-kkp-06.jpg`, alt: 'Uun memegang laptop dengan latar area pelabuhan', caption: 'Perjalanan ini terus berlanjut' },
]

function PageControls({ page, onNext, onBack, final = false, onRestart }) {
  return (
    <>
      {page > 0 && (
        <button className="journey-back" onClick={onBack} aria-label="Kembali ke halaman sebelumnya">
          <ArrowLeft size={17} />
        </button>
      )}
      {!final ? (
        <button className="journey-next" onClick={onNext}>
          Next <ArrowRight size={15} />
        </button>
      ) : final ? (
        <button className="journey-next journey-restart" onClick={onRestart}>
          Ulangi <RotateCcw size={14} />
        </button>
      ) : null}
    </>
  )
}

function PageDecor() {
  return (
    <>
      <Heart className="journey-heart journey-heart-left" size={27} fill="currentColor" aria-hidden="true" />
      <Heart className="journey-heart journey-heart-right" size={23} fill="currentColor" aria-hidden="true" />
      <span className="journey-stamp" aria-hidden="true">♡</span>
      <span className="page-doodle doodle-sparkle" aria-hidden="true">✦</span>
      <span className="page-doodle doodle-heart" aria-hidden="true">♡</span>
      <span className="page-doodle doodle-flower" aria-hidden="true">✿</span>
    </>
  )
}

export default function ThankYouJourney({ onRestart }) {
  const [page, setPage] = useState(0)
  const [selectedFlower, setSelectedFlower] = useState(null)
  const [selectedEncouragement, setSelectedEncouragement] = useState(null)
  const [selectedMilestone, setSelectedMilestone] = useState('one')
  const [revealedPhotoIds, setRevealedPhotoIds] = useState([])
  const [burstKey, setBurstKey] = useState(0)
  const [showBurst, setShowBurst] = useState(false)
  const [heartGameTaps, setHeartGameTaps] = useState(0)
  const [heartGameTimeLeft, setHeartGameTimeLeft] = useState(heartGameDuration)
  const [heartGameActive, setHeartGameActive] = useState(false)
  const [heartTarget, setHeartTarget] = useState({ left: '50%', top: '50%' })
  const [lovePercent, setLovePercent] = useState(0)
  const [isHoldingLove, setIsHoldingLove] = useState(false)
  const [wordSelection, setWordSelection] = useState([])
  const [wordError, setWordError] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [quizFeedback, setQuizFeedback] = useState('Jawab tiga pertanyaan untuk membuka pesan berikutnya.')
  const [gameCards, setGameCards] = useState(createMemoryCards)
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [checkingCards, setCheckingCards] = useState(false)
  const [gameMessage, setGameMessage] = useState('Temukan tiga pasangan untuk membuka pesan berikutnya.')
  const [finalLetterStored, setFinalLetterStored] = useState(false)
  const pageRef = useRef(null)
  const finalLetterRef = useRef(null)
  const finalEnvelopeRef = useRef(null)
  const finalFlapRef = useRef(null)
  const finalSealRef = useRef(null)
  const totalPages = 7
  const isFinalPage = page === totalPages - 1
  const heartGameComplete = heartGameTaps >= heartGameGoal
  const wordValue = wordSelection.map((id) => wordPuzzleLetters.find((letter) => letter.id === id)?.value ?? '').join('')
  const wordGameComplete = wordValue === wordPuzzleAnswer
  const quizComplete = quizIndex === symbolQuiz.length
  const loveMeterComplete = lovePercent === 100
  const loveEmoji = lovePercent >= 100 ? '😍'
    : lovePercent >= 81 ? '🥰'
      : lovePercent >= 61 ? '😊'
        : lovePercent >= 41 ? '😳'
          : lovePercent >= 21 ? '😠'
            : '😡'

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const isMobile = window.matchMedia('(max-width: 700px)').matches
    const context = gsap.context(() => {
      const pageStart = isMobile
        ? { opacity: 0, y: 14 }
        : { opacity: 0, y: 28, scale: 0.92, rotation: -1.4 }
      const pageEnd = isMobile
        ? { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        : { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.78, ease: 'back.out(1.4)' }

      gsap.fromTo(pageRef.current,
        pageStart,
        pageEnd,
      )
      gsap.fromTo('.journey-animate',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          stagger: isMobile ? 0.045 : 0.085,
          duration: isMobile ? 0.48 : 0.65,
          delay: 0.08,
          ease: 'power3.out',
        },
      )
    }, pageRef)

    return () => context.revert()
  }, [page])

  useEffect(() => {
    if (page === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    setBurstKey((key) => key + 1)
    setShowBurst(true)
    const timerId = window.setTimeout(() => setShowBurst(false), 1700)
    return () => window.clearTimeout(timerId)
  }, [page])

  useEffect(() => {
    const stopLoveHold = () => setIsHoldingLove(false)

    window.addEventListener('blur', stopLoveHold)
    return () => {
      window.removeEventListener('blur', stopLoveHold)
    }
  }, [])

  useEffect(() => {
    if (!heartGameActive || page !== 2) return undefined

    const timerId = window.setInterval(() => {
      setHeartGameTimeLeft((timeLeft) => Math.max(timeLeft - 1, 0))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [heartGameActive, page])

  useEffect(() => {
    if (heartGameTimeLeft === 0) setHeartGameActive(false)
  }, [heartGameTimeLeft])

  useEffect(() => {
    if (!isHoldingLove || loveMeterComplete || page !== 11) return undefined

    const timerId = window.setInterval(() => {
      setLovePercent((percent) => Math.min(percent + 2, 100))
    }, 70)

    return () => window.clearInterval(timerId)
  }, [isHoldingLove, loveMeterComplete, page])

  useEffect(() => {
    if (loveMeterComplete) setIsHoldingLove(false)
  }, [loveMeterComplete])

  useEffect(() => {
    setFinalLetterStored(false)
  }, [page])

  const startHeartGame = () => {
    setHeartGameTaps(0)
    setHeartGameTimeLeft(heartGameDuration)
    setHeartTarget(createHeartTarget())
    setHeartGameActive(true)
  }

  const tapHeartTarget = () => {
    if (!heartGameActive) return

    const nextTaps = heartGameTaps + 1
    setHeartGameTaps(nextTaps)
    if (nextTaps === heartGameGoal) {
      setHeartGameActive(false)
      return
    }

    setHeartTarget(createHeartTarget())
  }

  const startLoveHold = (event) => {
    if (loveMeterComplete) return

    if (event.type === 'pointerdown') {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
    } else if (event.type === 'keydown') {
      if (event.repeat || ![' ', 'Enter'].includes(event.key)) return
      event.preventDefault()
    }

    setIsHoldingLove(true)
  }

  const stopLoveHold = (event) => {
    if (event.type === 'keyup') {
      if (![' ', 'Enter'].includes(event.key)) return
      event.preventDefault()
    }

    setIsHoldingLove(false)
    if (event.type === 'pointerup' && event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const continueAfterLoveMeter = () => {
    if (!loveMeterComplete) return
    nextPage()
  }

  const storeFinalLetter = () => {
    if (finalLetterStored || !finalLetterRef.current) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFinalLetterStored(true)
      return
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => setFinalLetterStored(true),
      })

      timeline
        .to(finalEnvelopeRef.current, {
          y: -8,
          scale: 1.04,
          duration: 0.35,
          ease: 'back.out(1.8)',
        })
        .to(finalLetterRef.current, {
          y: 98,
          scaleX: 0.88,
          duration: 0.85,
          ease: 'power3.in',
        }, '-=0.05')
        .to(finalLetterRef.current, {
          scaleY: 0.25,
          opacity: 0,
          duration: 0.28,
          ease: 'power2.in',
        })
        .set(finalFlapRef.current, { zIndex: 5 })
        .to(finalFlapRef.current, {
          rotationX: 0,
          duration: 0.55,
          ease: 'power2.inOut',
        })
        .fromTo(finalSealRef.current,
          { scale: 0, opacity: 0, y: 8 },
          { scale: 1, opacity: 1, y: 0, duration: 0.48, ease: 'back.out(2.2)' },
          '-=0.12',
        )
        .to('.final-envelope-spark', {
          opacity: 1,
          scale: 1,
          y: -28,
          stagger: 0.06,
          duration: 0.5,
          ease: 'back.out(2)',
        }, '-=0.25')
        .to('.final-envelope-spark', {
          opacity: 0,
          y: -48,
          stagger: 0.04,
          duration: 0.55,
        })
    }, pageRef)

    window.setTimeout(() => context.revert(), 3800)
  }

  const selectWordLetter = (letter) => {
    if (wordGameComplete || wordSelection.includes(letter.id)) return

    const nextWord = `${wordValue}${letter.value}`
    if (wordPuzzleAnswer.startsWith(nextWord)) {
      setWordSelection((selection) => [...selection, letter.id])
      setWordError(false)
      return
    }

    setWordSelection([])
    setWordError(true)
  }

  const resetWordSelection = () => {
    setWordSelection([])
    setWordError(false)
  }

  const answerSymbolQuiz = (answer) => {
    if (answer !== symbolQuiz[quizIndex].answer) {
      setQuizFeedback('Belum tepat, coba pilih simbol lain ♡')
      return
    }

    const nextIndex = quizIndex + 1
    setQuizIndex(nextIndex)
    setQuizFeedback(nextIndex === symbolQuiz.length
      ? 'Semuanya tepat! Kamu berhasil membuka pesan berikutnya.'
      : 'Tepat! Satu langkah lagi.')
  }

  const flipMemoryCard = (card) => {
    if (checkingCards || flippedCards.includes(card.id) || matchedPairs.includes(card.pair)) return

    const selectedCards = [...flippedCards, card.id]
    setFlippedCards(selectedCards)
    if (selectedCards.length === 1) {
      setGameMessage('Pilih satu kartu lagi untuk menemukan pasangannya.')
      return
    }

    const firstCard = gameCards.find((gameCard) => gameCard.id === selectedCards[0])
    const isMatch = firstCard?.pair === card.pair
    setCheckingCards(true)

    if (isMatch) {
      const nextMatchedPairs = [...matchedPairs, card.pair]
      window.setTimeout(() => {
        setMatchedPairs(nextMatchedPairs)
        setFlippedCards([])
        setCheckingCards(false)
        setGameMessage(nextMatchedPairs.length === memoryFaces.length
          ? 'Semua pasangan ditemukan! Pesan berikutnya sudah terbuka.'
          : 'Pasangan cocok! Lanjutkan mencari yang lain.')
      }, 380)
      return
    }

    setGameMessage('Belum cocok. Coba ingat posisi kartunya, ya.')
    window.setTimeout(() => {
      setFlippedCards([])
      setCheckingCards(false)
    }, 850)
  }

  const nextPage = () => setPage((currentPage) => Math.min(currentPage + 1, totalPages - 1))
  const previousPage = () => setPage((currentPage) => Math.max(currentPage - 1, 0))
  const togglePhotoReveal = (photoId) => {
    setRevealedPhotoIds((current) => current.includes(photoId)
      ? current.filter((id) => id !== photoId)
      : [...current, photoId])
  }
  const gameComplete = matchedPairs.length === memoryFaces.length

  return (
    <main className="journey-shell">
      {showBurst && (
        <div className="journey-confetti" key={burstKey} aria-hidden="true">
          {Array.from({ length: 34 }, (_, index) => {
            const angle = (index / 34) * Math.PI * 2
            const distance = 110 + (index % 5) * 32
            return (
              <span
                key={index}
                style={{
                  '--burst-x': `${Math.cos(angle) * distance}px`,
                  '--burst-y': `${Math.sin(angle) * distance}px`,
                  '--burst-delay': `${(index % 6) * 22}ms`,
                  '--burst-rotate': `${index * 47}deg`,
                }}
              >
                {['✦', '♡', '✿', '•', '★'][index % 5]}
              </span>
            )
          })}
        </div>
      )}
      <div className="journey-topline">
        <a className="journey-brand" href="#journey-start"><Heart size={15} fill="currentColor" /> untuk Uun</a>
        <div className="journey-top-actions">
          <span>CONGRATULATION 1/3</span>
          <MusicPlayer />
        </div>
      </div>

      <div className="journey-progress" aria-label={`Halaman ${page + 1} dari ${totalPages}`}>
        {Array.from({ length: totalPages }, (_, index) => (
          <span key={index} className={index <= page ? 'is-complete' : ''} />
        ))}
      </div>

      <section ref={pageRef} id="journey-start" className={`journey-card journey-page-${page}`} aria-live="polite">
        <PageDecor />
        <PageControls
          page={page}
          onNext={nextPage}
          onBack={previousPage}
          final={isFinalPage}
          onRestart={onRestart}
        />

        {page === 0 && (
          <div className="cover-content">
            <span className="journey-kicker journey-animate">UNTUK SAYANGKU</span>
            <div className="cover-stationery journey-animate" aria-hidden="true">
              <span className="cover-flower">✿</span>
              <Mail size={58} strokeWidth={1.1} />
              <Feather size={35} strokeWidth={1.1} />
            </div>
            <h1 className="journey-script cover-title journey-animate">Congrat’s<br />1/3 nya sayang</h1>
            <p className="cover-caption journey-animate">Aku tahu kamu sudah berusaha. Aku bangga padamu.</p>
          </div>
        )}

        {page === -2 && (
          <div className="heart-game-content">
            <span className="journey-kicker journey-animate">PERMAINAN PEMBUKA PESAN</span>
            <h1 className="journey-script journey-animate">Tangkap 5 rasa bangga!</h1>
            <p className="heart-game-instructions journey-animate">
              Tangkap hati yang muncul sebelum waktunya habis.
            </p>
            <div className="heart-game-score" aria-label={`${heartGameTaps} dari ${heartGameGoal} hati terkumpul`}>
              <span>♡ {heartGameTaps}/{heartGameGoal}</span>
              {heartGameActive && <span>Sisa waktu: {heartGameTimeLeft} detik</span>}
            </div>
            <div className="heart-game-arena">
              {heartGameActive && (
                <button
                  key={heartGameTaps}
                  className="heart-game-target"
                  style={heartTarget}
                  onClick={tapHeartTarget}
                  aria-label="Tangkap hati"
                >
                  <Heart size={27} fill="currentColor" />
                </button>
              )}
              {!heartGameActive && !heartGameComplete && (
                <span className="heart-game-prompt" aria-hidden="true">♡</span>
              )}
              {heartGameComplete && (
                <span className="heart-game-win" aria-hidden="true">✨♡✨</span>
              )}
            </div>
            <p className="heart-game-status" aria-live="polite">
              <TypewriterText key={`${heartGameComplete}-${heartGameActive}-${heartGameTimeLeft === 0}`} speed={55}>
                {heartGameComplete
                  ? 'Semua hati tertangkap. Kamu juga hebat.'
                  : heartGameActive
                    ? 'Tangkap hatinya sebelum kabur!'
                    : heartGameTimeLeft === 0
                      ? 'Waktunya habis! Coba lagi, hatinya masih menunggu.'
                      : 'Tangkap semua hati, lalu lanjutkan.'}
              </TypewriterText>
            </p>
            {heartGameComplete ? (
              <button className="journey-next heart-game-action" onClick={nextPage}>
                Buka pesannya <ArrowRight size={15} />
              </button>
            ) : !heartGameActive ? (
              <button className="journey-next heart-game-action" onClick={startHeartGame}>
                {heartGameTimeLeft === 0 ? 'Coba lagi' : 'Mulai permainan'} <ArrowRight size={15} />
              </button>
            ) : null}
          </div>
        )}

        {page === -4 && (
          <div className="word-game-content">
            <span className="journey-kicker journey-animate">TEKA-TEKI HURUF</span>
            <h1 className="journey-script journey-animate">Susun kata ini</h1>
            <p className="word-game-instructions journey-animate">
              Susun kata yang cocok untuk kamu hari ini.
            </p>
            <div className="word-game-slots" aria-label="Kata yang sudah dirangkai">
              {wordPuzzleAnswer.split('').map((_, index) => {
                const selectedLetter = wordPuzzleLetters.find((letter) => letter.id === wordSelection[index])
                return <span className={selectedLetter ? 'is-filled' : ''} key={index}>{selectedLetter?.value ?? '·'}</span>
              })}
            </div>
            <div className="word-game-letters">
              {wordPuzzleLetters.map((letter) => (
                <button
                  className="word-letter"
                  key={letter.id}
                  onClick={() => selectWordLetter(letter)}
                  disabled={wordSelection.includes(letter.id) || wordGameComplete}
                  aria-label={`Huruf ${letter.value}`}
                  aria-pressed={wordSelection.includes(letter.id)}
                >
                  {letter.value}
                </button>
              ))}
            </div>
            <p className={`word-game-status ${wordError ? 'has-error' : ''}`} aria-live="polite">
              {wordGameComplete
                ? 'Benar. Kamu memang HEBAT.'
                : wordError
                  ? 'Belum jadi kata yang pas. Susun lagi dari awal, ya.'
                  : 'Petunjuk: kata untuk pencapaianmu hari ini.'}
            </p>
            {!wordGameComplete && wordSelection.length > 0 && (
              <button className="word-game-reset" onClick={resetWordSelection}>Ulangi susunan</button>
            )}
            {wordGameComplete && (
              <button className="journey-next word-game-next" onClick={nextPage}>
                Lanjut ke pesanku <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === -6 && (
          <div className="game-content">
            <span className="journey-kicker journey-animate">PERMAINAN KECIL UNTUKMU</span>
            <h1 className="journey-script journey-animate">Temukan pasangannya</h1>
            <p className="game-instructions journey-animate">Buka dua kartu dan temukan tiga pasangan. Setelah semuanya cocok, pesan berikutnya terbuka.</p>
            <div className="memory-game-grid">
              {gameCards.map((card, index) => {
                const isMatched = matchedPairs.includes(card.pair)
                const isFaceUp = isMatched || flippedCards.includes(card.id)

                return (
                  <button
                    className={`memory-game-card ${isFaceUp ? 'is-face-up' : ''} ${isMatched ? 'is-matched' : ''}`}
                    key={card.id}
                    onClick={() => flipMemoryCard(card)}
                    disabled={checkingCards || isMatched || flippedCards.includes(card.id)}
                    aria-label={`Kartu ${index + 1}${isFaceUp ? `, ${card.label}` : ', tertutup'}`}
                    aria-pressed={isFaceUp}
                  >
                    <span className="memory-card-inner">
                      <span className="memory-card-back" aria-hidden="true"><Heart size={25} /></span>
                      <span className="memory-card-face" aria-hidden="true">
                        <strong>{card.symbol}</strong>
                        <small>{card.label}</small>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
            <p className="game-status" aria-live="polite">
              <TypewriterText key={gameMessage} speed={55}>{gameMessage}</TypewriterText>
            </p>
            {gameComplete && (
              <button className="journey-next game-next" onClick={nextPage}>
                Buka pesan berikutnya <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === -8 && (
          <div className="quiz-game-content">
            <span className="journey-kicker journey-animate">KUIS KECIL TENTANG PESANKU</span>
            <h1 className="journey-script journey-animate">Tebak simbolnya</h1>
            {!quizComplete ? (
              <>
                <p className="quiz-game-progress">Pertanyaan {quizIndex + 1} dari {symbolQuiz.length}</p>
                <h2 className="quiz-game-question">{symbolQuiz[quizIndex].prompt}</h2>
                <div className="quiz-game-options">
                  {symbolQuiz[quizIndex].options.map((option) => (
                    <button className="quiz-option" key={option.label} onClick={() => answerSymbolQuiz(option.label)}>
                      <span aria-hidden="true">{option.symbol}</span>
                      {option.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="quiz-game-complete" aria-hidden="true">✦♡✿</div>
            )}
            <p className="quiz-game-feedback" aria-live="polite">
              <TypewriterText key={quizFeedback} speed={55}>{quizFeedback}</TypewriterText>
            </p>
            {quizComplete && (
              <button className="journey-next quiz-game-next" onClick={nextPage}>
                Lanjutkan cerita <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === -3 && (
          <div className="reveal-content">
            <span className="journey-kicker journey-animate">CONGRATULATION UNTUKMU</span>
            <div className="reveal-number journey-animate" aria-hidden="true"><Heart size={54} fill="currentColor" /></div>
            <img className="reveal-photo journey-animate" src={photos[0]} alt="Ilustrasi kenangan untuk Uun" />
            <h1 className="journey-script journey-animate">Kamu Hebat</h1>
            <p className="reveal-caption journey-animate">Seminar Review KKP selesai. Aku bangga padamu.</p>
          </div>
        )}

        {page === 1 && (
          <div className="message-layout">
            <div className="message-photo-wrap journey-animate">
              <img src={photos[1]} alt="Ilustrasi untuk kenangan bersama" />
              <span className="photo-caption">SATU LANGKAH MENUJU SEMUA IMPIANMU</span>
            </div>
            <article className="message-panel journey-animate">
              <span className="panel-kicker">UNTUK SAYANGKU</span>
              <h1 className="journey-script">
                <TypewriterText key={`message-title-${page}`} speed={85}>Selamat. Beres satu.</TypewriterText>
              </h1>
              <p>
                <TypewriterText key={`message-first-${page}`} speed={55} startDelay={2200}>
                  Seminar Review KKP sudah Beres. Kamu sampai di sini murni karena usaha bukan hoki. Bagus sih, tapi jangan kaget, aku emang sudah tahu kamu bisa.
                </TypewriterText>
              </p>
              <p>
                <TypewriterText key={`message-second-${page}`} speed={55} startDelay={10500}>
                  Istirahat dulu, nggak usah sok kuat mikirin tahap selanjutnya.
                </TypewriterText>
              </p>
              <p className="message-sign">
                <TypewriterText key={`message-sign-${page}`} speed={55} startDelay={15500}>
                  Jujur agak bangga. Jangan geer dan nggak usah senyum-senyum baca ini—jatah pujian bulan ini sudah habis. ♡
                </TypewriterText>
              </p>
            </article>
          </div>
        )}

        {page === -7 && (
          <div className="reasons-content">
            <span className="journey-kicker journey-animate">SEKEDAR PENGINGAT</span>
            <h1 className="journey-script journey-animate">Kamu sudah berusaha</h1>
            <div className="reason-grid">
              {reasons.map((reason, index) => (
                <article className="reason-card journey-animate" key={reason.title}>
                  <span className="reason-number">0{index + 1}</span>
                  <Heart size={19} fill="currentColor" />
                  <h2 className="journey-script">{reason.title}</h2>
                  <p>{reason.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {page === -9 && (
          <div className="long-note-layout">
            <div className="photo-stack journey-animate">
              {photos.map((photo, index) => (
                <figure className={`stack-photo stack-photo-${index + 1}`} key={photo}>
                  <img src={photo} alt={`Ilustrasi kenangan ${index + 1}`} />
                </figure>
              ))}
            </div>
            <article className="long-note-panel journey-animate">
              <span className="panel-kicker">UNTUK UUN</span>
              <h1 className="journey-script">Bangga padamu</h1>
              <p>Hari ini kamu sudah membuktikan bahwa kamu bisa lewatinya.</p>
              <p>Istirahat dulu. Untuk 2/3 dan 3/3 nanti, jalani satu per satu—pelan juga boleh.</p>
              <p className="message-sign">Aku tetap mendukungmu ♡</p>
            </article>
          </div>
        )}

        {page === 2 && (
          <div className="digital-bouquet-layout">
            <header className="digital-bouquet-heading journey-animate">
              <span className="journey-kicker">UNTUK KAMU YANG AKU BANGGAKAN</span>
              <h1 className="journey-script">Buket Digital</h1>
              <p>Pilih satu bunga. Masing-masing punya pesan kecil untukmu.</p>
            </header>
            <div className="digital-bouquet-stage journey-animate" role="group" aria-label="Pilih bunga untuk membaca maknanya">
              <svg className="digital-bouquet-stems" viewBox="0 0 360 270" aria-hidden="true">
                <path d="M50 64 C72 122 121 179 180 230" />
                <path d="M115 27 C127 103 151 173 180 230" />
                <path d="M180 12 L180 230" />
                <path d="M245 27 C233 103 209 173 180 230" />
                <path d="M310 64 C288 122 239 179 180 230" />
                <path className="bouquet-leaf-line" d="M103 144 C75 128 72 112 77 103 C101 110 112 126 103 144Z" />
                <path className="bouquet-leaf-line" d="M257 145 C285 129 288 113 283 104 C259 111 248 127 257 145Z" />
              </svg>
              {digitalFlowers.map((flower, index) => (
                <button
                  className={`digital-flower-button digital-flower-${index + 1} ${selectedFlower?.name === flower.name ? 'is-selected' : ''}`}
                  key={flower.name}
                  style={{ '--flower-left': flower.left, '--flower-top': flower.top }}
                  onClick={() => setSelectedFlower(flower)}
                  aria-label={`${flower.name}: ${flower.message}`}
                  aria-pressed={selectedFlower?.name === flower.name}
                >
                  <span aria-hidden="true">{flower.symbol}</span>
                </button>
              ))}
              <div className="digital-bouquet-vase" aria-hidden="true"><span>♡</span></div>
            </div>
            <div className={`flower-meaning-card ${selectedFlower ? 'has-meaning' : ''}`} aria-live="polite">
              {selectedFlower ? (
                <>
                  <span className="flower-meaning-label">BUNGA {selectedFlower.name.toUpperCase()}</span>
                  <TypewriterText as="p" key={selectedFlower.name} speed={55}>{selectedFlower.message}</TypewriterText>
                </>
              ) : (
                <p>Ketuk bunga untuk melihat maknanya ♡</p>
              )}
            </div>
          </div>
        )}

        {page === -11 && (
          <div className={`love-meter-content ${loveMeterComplete ? 'is-celebrating' : ''}`}>
            <span className="love-meter-kicker journey-animate">SEBELUM UCAPAN TERAKHIR</span>
            <h1 className="love-meter-title journey-animate">Seberapa semangat kamu menuju 3/3?</h1>
            <div
              className="love-meter-score journey-animate"
              role="progressbar"
              aria-label="Meter semangat"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={lovePercent}
            >
              {lovePercent}% <span>{loveEmoji}</span>
            </div>
            <div
              className={`love-meter-visual ${isHoldingLove ? 'is-holding' : ''} ${loveMeterComplete ? 'is-complete' : ''}`}
              style={{ '--love-fill': `${lovePercent}%` }}
              aria-hidden="true"
            >
              <Heart
                className="love-meter-fill"
                size={112}
                fill="currentColor"
                stroke="none"
              />
              <Heart
                className="love-meter-outline"
                size={112}
                strokeWidth={1.2}
                fill="none"
              />
            </div>
            {loveMeterComplete && (
              <div className="love-celebration" aria-hidden="true">
                {Array.from({ length: 42 }, (_, index) => {
                  const angle = (index / 21) * Math.PI * 2
                  const distance = 82 + (index % 7) * 19
                  return (
                    <span
                      className={`love-confetti love-confetti-${index % 6}`}
                      key={index}
                      style={{
                        '--confetti-x': `${Math.cos(angle) * distance}px`,
                        '--confetti-y': `${Math.sin(angle) * distance - 35}px`,
                        '--confetti-delay': `${(index % 7) * 38 + (index >= 21 ? 180 : 0)}ms`,
                        '--confetti-rotation': `${index * 53}deg`,
                      }}
                    >
                      {['♡', '✦', '', '♥', '✧', ''][index % 6]}
                    </span>
                  )
                })}
              </div>
            )}
            <button
              className="love-meter-hold-button journey-animate"
              onPointerDown={startLoveHold}
              onPointerUp={stopLoveHold}
              onPointerCancel={stopLoveHold}
              onPointerLeave={() => setIsHoldingLove(false)}
              onKeyDown={startLoveHold}
              onKeyUp={stopLoveHold}
              onBlur={() => setIsHoldingLove(false)}
              disabled={loveMeterComplete}
              aria-label="Tekan dan tahan tombol ini untuk mengisi meter semangat sampai 100 persen"
            >
              {loveMeterComplete ? 'Semangat penuh! ♡' : isHoldingLove ? 'Tahan terus...' : 'Tekan & tahan di sini'}
            </button>
            <p className="love-meter-caption journey-animate" aria-live="polite">
              {loveMeterComplete
                ? '100%! Semangatmu masih penuh. Ini ucapan terakhir ♡'
                : isHoldingLove
                  ? 'Tahan terus sampai hatinya terisi penuh!'
                  : 'Isi meter semangat sampai 100%.'}
            </p>
            {loveMeterComplete && (
              <button className="journey-next love-meter-next journey-animate" onClick={continueAfterLoveMeter}>
                Buka ucapan terakhir <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === 3 && (
          <div className="mood-support-layout">
            <span className="journey-kicker journey-animate">BUKA SAAT KAMU BUTUH SEMANGAT</span>
            <h1 className="journey-script journey-animate">Untuk hari-hari berat</h1>
            <p className="mood-support-hint journey-animate">Apa yang kamu rasakan hari ini?</p>
            <div className="mood-support-options journey-animate" role="group" aria-label="Pilih pesan penyemangat">
              {encouragements.map((encouragement) => (
                <button
                  className={`mood-support-option ${selectedEncouragement?.id === encouragement.id ? 'is-selected' : ''}`}
                  key={encouragement.id}
                  onClick={() => setSelectedEncouragement(encouragement)}
                  aria-pressed={selectedEncouragement?.id === encouragement.id}
                >
                  <span aria-hidden="true">{encouragement.symbol}</span>
                  {encouragement.label}
                </button>
              ))}
            </div>
            <div className={`mood-support-message ${selectedEncouragement ? 'has-message' : ''}`} aria-live="polite">
              {selectedEncouragement
                ? <TypewriterText as="p" key={selectedEncouragement.id} speed={55}>{selectedEncouragement.message}</TypewriterText>
                : <p>Ketuk salah satu pilihan. Ada pesan kecil untukmu ♡</p>}
            </div>
          </div>
        )}

        {page === 4 && (
          <div className="milestone-map-layout">
            <span className="journey-kicker journey-animate">LANGKAH DEMI LANGKAH</span>
            <h1 className="journey-script journey-animate">Perjalanan KKP-mu</h1>
            <p className="milestone-map-hint journey-animate">Setiap tahap membawamu lebih dekat ke tujuan.</p>
            <div className="milestone-track journey-animate" role="group" aria-label="Pilih tahap perjalanan KKP">
              <span className="milestone-track-line" aria-hidden="true" />
              {kkpMilestones.map((milestone) => (
                <button
                  className={`milestone-stop ${milestone.complete ? 'is-complete' : ''} ${selectedMilestone === milestone.id ? 'is-selected' : ''}`}
                  key={milestone.id}
                  onClick={() => setSelectedMilestone(milestone.id)}
                  aria-pressed={selectedMilestone === milestone.id}
                >
                  <span className="milestone-fraction">{milestone.fraction}</span>
                  <span className="milestone-title">{milestone.title}</span>
                  {milestone.complete && <span className="milestone-status">SELESAI</span>}
                </button>
              ))}
            </div>
            <div className="milestone-message" aria-live="polite">
              <TypewriterText
                as="p"
                key={selectedMilestone}
                speed={55}
              >
                {kkpMilestones.find((milestone) => milestone.id === selectedMilestone)?.status}
              </TypewriterText>
            </div>
          </div>
        )}

        {page === 5 && (
          <div className="photo-reveal-layout">
            <header className="photo-reveal-heading journey-animate">
              <span className="journey-kicker">MOMEN KECIL YANG BERARTI</span>
              <h1 className="journey-script">Album Momen</h1>
              <p>Ketuk kartu untuk mengungkap foto satu per satu.</p>
            </header>
            <div className="photo-reveal-grid">
              {uunPhotoMemories.map((photo, index) => {
                const isRevealed = revealedPhotoIds.includes(photo.id)
                return (
                  <button
                    className={`photo-reveal-card journey-animate ${isRevealed ? 'is-revealed' : ''}`}
                    key={photo.id}
                    type="button"
                    onClick={() => togglePhotoReveal(photo.id)}
                    aria-label={`${isRevealed ? 'Sembunyikan' : 'Ungkap'} foto ${index + 1}: ${photo.alt}`}
                    aria-pressed={isRevealed}
                  >
                    <span className="photo-reveal-inner">
                      <span className="photo-reveal-front" aria-hidden={isRevealed}>
                        <Camera size={28} aria-hidden="true" />
                        <span>Ketuk untuk mengungkap</span>
                        <span className="photo-reveal-number">0{index + 1}</span>
                      </span>
                      <span className="photo-reveal-back" aria-hidden={!isRevealed}>
                        <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                        <span className="photo-reveal-caption">{photo.caption}</span>
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {page === 6 && (
          <div className="wish-content">
            <div className="wish-sparkles journey-animate" aria-hidden="true">
              <Stars size={31} />
              <Heart size={24} fill="currentColor" />
              <Sparkles size={27} />
            </div>
            <span className="journey-kicker journey-animate">PENUTUP</span>
            <h1 className="journey-script journey-animate">Satu tahap sudah selesai</h1>
            <div className="final-envelope-action journey-animate">
              <div ref={finalEnvelopeRef} className={`final-letter-envelope ${finalLetterStored ? 'is-stored' : ''}`}>
                <span className="final-envelope-spark final-envelope-spark-a" aria-hidden="true">✦</span>
                <span className="final-envelope-spark final-envelope-spark-b" aria-hidden="true">♡</span>
                <span className="final-envelope-spark final-envelope-spark-c" aria-hidden="true">✿</span>
                <div ref={finalLetterRef} className="final-letter">
                  <Heart size={17} fill="currentColor" />
                  <span>UNTUK UUN</span>
                </div>
                <div className="final-envelope-back" />
                <div className="final-envelope-left" />
                <div className="final-envelope-right" />
                <div className="final-envelope-bottom" />
                <div ref={finalFlapRef} className="final-envelope-flap" />
                <div ref={finalSealRef} className="final-envelope-seal">
                  <Heart size={15} fill="currentColor" />
                </div>
              </div>
              <button
                className="final-store-button"
                onClick={storeFinalLetter}
                disabled={finalLetterStored}
              >
                {finalLetterStored ? <><Heart size={14} fill="currentColor" /> Surat tersimpan</> : <><Mail size={15} /> Simpan surat</>}
              </button>
            </div>
            <p className="journey-animate">
              Selamat ya, satu dari tiga tahap sudah selesai. Semoga tahap berikutnya berjalan lancar. Istirahat dulu dan nikmati pencapaianmu hari ini.
            </p>
          </div>
        )}
      </section>

      <p className="journey-footer">UNTUK UUN <Heart size={12} fill="currentColor" /> DARI ABBAS</p>

    </main>
  )
}
