import React, { useEffect, useState } from 'react'
import christmasBg from '../assets/christmas-countdown.png'

const getTimeLeft = () => {
  const now = new Date()

  let year = now.getFullYear()
  let christmas = new Date(year, 11, 25, 0, 0, 0)

  // If Christmas has passed, target next year
  if (now >= christmas) {
    year++
    christmas = new Date(year, 11, 25, 0, 0, 0)
  }

  const difference = christmas - now

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  }
}

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const countdownItems = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ]

  return (
    <section
      className="countdown-section"
      id="countdown"
      style={{
  backgroundImage: `
    linear-gradient(
      rgba(16, 27, 61, 0.45),
      rgba(16, 27, 61, 0.65)
    ),
    url(${christmasBg})
  `
}}
    >

      <div className="countdown-content">

        <p className="countdown-subtitle">
          ✨ THE MAGIC IS COMING ✨
        </p>

        <h2>Countdown to Christmas</h2>

        <p className="countdown-intro">
          The most wonderful time of the year is almost here!
          Get ready for a magical Christmas celebration.
        </p>

        <div className="countdown-grid">
          {countdownItems.map((item) => (
            <div className="countdown-card" key={item.label}>
              <h3>{String(item.value).padStart(2, '0')}</h3>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <p className="countdown-message">
          🎄 Let the Christmas magic begin! 🎄
        </p>

      </div>

    </section>
  )
}

export default Countdown