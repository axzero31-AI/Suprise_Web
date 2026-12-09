import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowLeft, ArrowRight, Feather, Frown, Heart, Mail, RotateCcw, Sparkles, Stars } from 'lucide-react'

const correctKey = '090106'
const keyChoices = ['102026', '090106', '021026', '012026', '200216', '121026']
const photos = [
  `${import.meta.env.BASE_URL}assets/images/memory-01.svg`,
  `${import.meta.env.BASE_URL}assets/images/memory-02.svg`,
  `${import.meta.env.BASE_URL}assets/images/memory-03.svg`,
]
const memoryFaces = [
  { pair: 'heart', symbol: '♡', label: 'Syukur' },
  { pair: 'flower', symbol: '✿', label: 'Kebaikan' },
  { pair: 'star', symbol: '✧', label: 'Harapan' },
]
const heartGameGoal = 5
const heartGameDuration = 12
const wordPuzzleAnswer = 'SYUKUR'
const wordPuzzleLetters = [
  { id: 'letter-u-1', value: 'U' },
  { id: 'letter-r', value: 'R' },
  { id: 'letter-s', value: 'S' },
  { id: 'letter-y', value: 'Y' },
  { id: 'letter-u-2', value: 'U' },
  { id: 'letter-k', value: 'K' },
]
const symbolQuiz = [
  {
    prompt: 'Simbol apa yang cocok untuk rasa sayang dan syukur?',
    options: [{ symbol: '✿', label: 'Bunga' }, { symbol: '♡', label: 'Hati' }, { symbol: '☁', label: 'Awan' }],
    answer: 'Hati',
  },
  {
    prompt: 'Bunga kecil mengingatkanku pada...',
    options: [{ symbol: '✿', label: 'Kebaikan' }, { symbol: '☂', label: 'Hujan' }, { symbol: '☾', label: 'Malam' }],
    answer: 'Kebaikan',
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
  { title: 'Senyummu', text: 'Tawamu sering bikin hariku lebih ringan.' },
  { title: 'Caramu hadir', text: 'Makasih sudah mau mendengarkan dan menemani.' },
  { title: 'Kebaikanmu', text: 'Perhatian kecilmu selalu aku hargai.' },
]

function PageControls({ page, onNext, onBack, final = false, onRestart }) {
  return (
    <>
      {page > 0 && (
        <button className="journey-back" onClick={onBack} aria-label="Kembali ke halaman sebelumnya">
          <ArrowLeft size={17} />
        </button>
      )}
      {![1, 2, 4, 6, 8, 11].includes(page) && !final ? (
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
  const [wrongKey, setWrongKey] = useState(false)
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
  const totalPages = 13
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

    const context = gsap.context(() => {
      gsap.fromTo(pageRef.current,
        { opacity: 0, y: 12, scale: 0.96, rotation: -0.5 },
        { opacity: 1, y: 0, scale: 1, rotation: 0, duration: 0.62, ease: 'back.out(1.35)' },
      )
      gsap.fromTo('.journey-animate',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, stagger: 0.07, duration: 0.55, delay: 0.06, ease: 'power3.out' },
      )
    }, pageRef)

    return () => context.revert()
  }, [page])

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setWrongKey(false)
    }
    const stopLoveHold = () => setIsHoldingLove(false)

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('blur', stopLoveHold)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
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

  const selectKey = (key) => {
    if (key !== correctKey) {
      setWrongKey(true)
      return
    }
    setPage(2)
  }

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
  const gameComplete = matchedPairs.length === memoryFaces.length

  return (
    <main className="journey-shell">
      <div className="journey-topline">
        <a className="journey-brand" href="#journey-start"><Heart size={15} fill="currentColor" /> untuk Uun</a>
        <span>PESAN UNTUK UUN</span>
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
            <span className="journey-kicker journey-animate">UNTUK UUN</span>
            <div className="cover-stationery journey-animate" aria-hidden="true">
              <span className="cover-flower">✿</span>
              <Mail size={58} strokeWidth={1.1} />
              <Feather size={35} strokeWidth={1.1} />
            </div>
            <h1 className="journey-script cover-title journey-animate">Hai, Uun.</h1>
            <p className="cover-name journey-animate">UUN</p>
            <p className="cover-caption journey-animate">Makasih sudah jadi bagian dari hari-hariku.</p>
          </div>
        )}

        {page === 1 && (
          <div className="key-content">
            <span className="journey-kicker journey-animate">SEBELUM MEMBACA PESAN BERIKUTNYA</span>
            <h1 className="journey-script journey-animate">Pilih Kata Kunci</h1>
            <p className="journey-subtitle journey-animate">masukkan kata kunci untuk membuka pesanku</p>
            <div className="key-grid">
              {keyChoices.map((key) => (
                <button className="key-choice journey-animate" key={key} onClick={() => selectKey(key)}>
                  {key}
                </button>
              ))}
            </div>
            <p className="key-hint journey-animate">Pilih tanggal yang berarti buat kita ♡</p>
          </div>
        )}

        {page === 2 && (
          <div className="heart-game-content">
            <span className="journey-kicker journey-animate">PERMAINAN PEMBUKA PESAN</span>
            <h1 className="journey-script journey-animate">Tangkap 5 hati!</h1>
            <p className="heart-game-instructions journey-animate">
              Ketuk hati yang melompat sebelum waktunya habis. Siap-siap, ya!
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
              {heartGameComplete
                ? 'Yeay! Semua hati tertangkap. Pesan berikutnya terbuka.'
                : heartGameActive
                  ? 'Tangkap hatinya sebelum kabur!'
                  : heartGameTimeLeft === 0
                    ? 'Waktunya habis! Coba lagi, hatinya masih menunggu.'
                    : 'Siap membuka pesan? Tangkap semua hati dulu!'}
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

        {page === 4 && (
          <div className="word-game-content">
            <span className="journey-kicker journey-animate">TEKA-TEKI HURUF</span>
            <h1 className="journey-script journey-animate">Susun kata ini</h1>
            <p className="word-game-instructions journey-animate">
              Susun hurufnya jadi kata yang menggambarkan perasaanku.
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
                ? 'Benar, SYUKUR! Sekarang pesan terima kasihnya terbuka.'
                : wordError
                  ? 'Belum jadi kata yang pas. Susun lagi dari awal, ya.'
                  : 'Petunjuk: kata ini adalah perasaan saat mengingat kebaikanmu.'}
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

        {page === 6 && (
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
            <p className="game-status" aria-live="polite">{gameMessage}</p>
            {gameComplete && (
              <button className="journey-next game-next" onClick={nextPage}>
                Buka pesan berikutnya <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === 8 && (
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
            <p className="quiz-game-feedback" aria-live="polite">{quizFeedback}</p>
            {quizComplete && (
              <button className="journey-next quiz-game-next" onClick={nextPage}>
                Lanjutkan cerita <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === 3 && (
          <div className="reveal-content">
            <span className="journey-kicker journey-animate">UNTUK KAMU, UUN</span>
            <div className="reveal-number journey-animate" aria-hidden="true"><Heart size={54} fill="currentColor" /></div>
            <img className="reveal-photo journey-animate" src={photos[0]} alt="Ilustrasi kenangan untuk Uun" />
            <h1 className="journey-script journey-animate">Terima Kasih</h1>
            <p className="reveal-caption journey-animate">Aku senang kamu ada di hidupku.</p>
          </div>
        )}

        {page === 5 && (
          <div className="message-layout">
            <div className="message-photo-wrap journey-animate">
              <img src={photos[1]} alt="Ilustrasi untuk kenangan bersama" />
              <span className="photo-caption">SATU DARI BANYAK KENANGAN</span>
            </div>
            <article className="message-panel journey-animate">
              <span className="panel-kicker">UNTUK UUN</span>
              <h1 className="journey-script">Terima kasih, Uun.</h1>
              <p>Mungkin aku jarang bilang, tapi aku senang kamu ada. Makasih sudah mau berbagi cerita, tertawa bareng, dan perhatian sama aku.</p>
              <p>Hal-hal kecil itu berarti buatku.</p>
              <p className="message-sign">Makasih ya ♡</p>
            </article>
          </div>
        )}

        {page === 7 && (
          <div className="reasons-content">
            <span className="journey-kicker journey-animate">HAL YANG KUSUKA DARIMU</span>
            <h1 className="journey-script journey-animate">Makasih untuk hal-hal kecil</h1>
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

        {page === 9 && (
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
              <h1 className="journey-script">Makasih ya</h1>
              <p>Makasih untuk cerita, tawa, dan perhatianmu. Aku menghargai semua kebaikan kecil yang kamu lakukan.</p>
              <p>Semoga hari-harimu menyenangkan dan dikelilingi orang-orang yang baik sama kamu.</p>
              <p className="message-sign">Senang kamu ada, Uun ♡</p>
            </article>
          </div>
        )}

        {page === 10 && (
          <div className="flowers-layout">
            <div className="bouquet-art journey-animate" role="img" aria-label="Ilustrasi buket bunga untuk Uun">
              <span className="petal petal-one" aria-hidden="true" />
              <span className="petal petal-two" aria-hidden="true" />
              <span className="petal petal-three" aria-hidden="true" />
              <span className="petal petal-four" aria-hidden="true" />
              <span className="petal petal-five" aria-hidden="true" />
              <span className="bouquet-flower flower-one">🌷</span>
              <span className="bouquet-flower flower-two">🌸</span>
              <span className="bouquet-flower flower-three">🌹</span>
              <span className="bouquet-flower flower-four">🌷</span>
              <span className="bouquet-leaf leaf-one">❧</span>
              <span className="bouquet-leaf leaf-two">❧</span>
              <div className="bouquet-wrap" />
              <span className="bouquet-ribbon">♡</span>
            </div>
            <article className="flowers-panel journey-animate">
              <span className="panel-kicker">BUAT KAMU</span>
              <h1 className="journey-script">Makasih, Uun</h1>
              <p>Makasih sudah bikin hari-hariku lebih menyenangkan.</p>
              <p>Semoga kamu selalu punya alasan untuk tersenyum dan orang-orang baik di sekitarmu.</p>
              <Sparkles size={22} aria-hidden="true" />
            </article>
          </div>
        )}

        {page === 11 && (
          <div className={`love-meter-content ${loveMeterComplete ? 'is-celebrating' : ''}`}>
            <span className="love-meter-kicker journey-animate">SEBELUM UCAPAN TERAKHIR</span>
            <h1 className="love-meter-title journey-animate">Seberapa sayang kamu sama aku?</h1>
            <div
              className="love-meter-score journey-animate"
              role="progressbar"
              aria-label="Meter sayang"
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
              aria-label="Tekan dan tahan tombol ini untuk mengisi meter sayang sampai 100 persen"
            >
              {loveMeterComplete ? 'Love penuh! ♡' : isHoldingLove ? 'Tahan terus...' : 'Tekan & tahan di sini'}
            </button>
            <p className="love-meter-caption journey-animate" aria-live="polite">
              {loveMeterComplete
                ? 'Wah, sampai 100%! Sekarang aku siap menyampaikan ucapan terakhir ♡'
                : isHoldingLove
                  ? 'Tahan terus sampai hatinya terisi penuh!'
                  : 'Tekan dan tahan tombol sampai 100% untuk membuka ucapan terakhir.'}
            </p>
            {loveMeterComplete && (
              <button className="journey-next love-meter-next journey-animate" onClick={continueAfterLoveMeter}>
                Buka ucapan terakhir <ArrowRight size={15} />
              </button>
            )}
          </div>
        )}

        {page === 12 && (
          <div className="wish-content">
            <div className="wish-sparkles journey-animate" aria-hidden="true">
              <Stars size={31} />
              <Heart size={24} fill="currentColor" />
              <Sparkles size={27} />
            </div>
            <span className="journey-kicker journey-animate">PESAN TERAKHIR</span>
            <h1 className="journey-script journey-animate">Semoga banyak cerita lagi.</h1>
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
              Semoga kita terus berbagi cerita dan hal-hal sederhana. Makasih sudah ada dan jadi bagian dari hari-hariku, Uun ♡
            </p>
          </div>
        )}
      </section>

      <p className="journey-footer">UNTUK UUN <Heart size={12} fill="currentColor" /> DARI AKU</p>

      {wrongKey && (
        <div className="key-error-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setWrongKey(false) }}>
          <section className="key-error-dialog" role="alertdialog" aria-modal="true" aria-labelledby="wrong-key-title">
            <Frown size={48} strokeWidth={1.4} aria-hidden="true" />
            <h2 id="wrong-key-title" className="journey-script">Belum tepat, Uun.</h2>
            <p>Coba lagi ya. Pesan berikutnya menunggu ♡</p>
            <button onClick={() => setWrongKey(false)}>Kembali</button>
          </section>
        </div>
      )}
    </main>
  )
}
