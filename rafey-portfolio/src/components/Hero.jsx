import { useRef, useState, useEffect } from 'react'

const GREETINGS = [
  "Hey, it's you!",
  'Hi! Welcome to my portfolio.',
  'Check out the portfolio',
]

export default function Hero() {
  const [zone, setZone] = useState('neutral')
  const [message, setMessage] = useState('')
  const zoneRef = useRef('neutral')   // abhi kaunsa zone hai (re-render ke baghair)
  const greetRef = useRef(0)          // agla greeting kaunsa hai
  const timerRef = useRef(null)

  function changeZone(newZone) {
    // Sirf tab kaam karo jab zone sach mein badla ho
    if (newZone !== zoneRef.current) {
      zoneRef.current = newZone
      setZone(newZone)

      if (newZone === 'left') setMessage('Anyone here on the left?')
      if (newZone === 'right') setMessage('Anyone here on the right?')
      if (newZone === 'center') {
        setMessage(GREETINGS[greetRef.current % GREETINGS.length])
        greetRef.current += 1
      }
    }

    // 2.5 second baad neutral par wapas
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      zoneRef.current = 'neutral'
      setZone('neutral')
    }, 2500)
  }

  function handleMove(e) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    if (x < 0.33) changeZone('left')
    else if (x > 0.67) changeZone('right')
    else changeZone('center')
  }

  useEffect(() => () => clearTimeout(timerRef.current), [])

  return (
    <section
      id="home"
      className="hero"
      onMouseMove={handleMove}
      onTouchStart={() => changeZone('center')}
    >
      <div className={`speech ${zone !== 'neutral' ? 'show' : ''}`} aria-live="polite">
        {message}
      </div>

      <div className="portrait-wrap">
        <div className="portrait-glow" />
        <div className={`portrait-placeholder tilt-${zone}`}>
          <svg viewBox="0 0 100 130" aria-hidden="true">
            <circle cx="50" cy="48" r="22" />
            <path d="M10 130c0-30 18-46 40-46s40 16 40 46z" />
          </svg>
          <span>Your portrait here</span>
        </div>
      </div>

      <h1>I'm Rafey, an AI Student &amp; Aspiring Frontend Developer.</h1>
      <p className="hint">Move your cursor to interact.</p>
      <a href="#projects" className={`cta ${zone === 'center' ? 'cta-active' : ''}`}>
        Explore my work
      </a>
    </section>
  )
}