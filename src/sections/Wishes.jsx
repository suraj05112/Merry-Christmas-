
import React, { useState } from 'react'
import { FaHeart, FaEnvelopeOpenText } from 'react-icons/fa'

const Wishes = () => {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [wishes, setWishes] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!name.trim() || !message.trim()) return

    setWishes((prev) => [
      ...prev,
      { name: name.trim(), message: message.trim() }
    ])

    setName('')
    setMessage('')
  }

  return (
    <section className="wishes-section" id="wishes">

      <div className="wishes-overlay"></div>

      <div className="wishes-content">

        <p className="wishes-subtitle">
          ✨ SPREAD LOVE & HAPPINESS ✨
        </p>

        <h2>Christmas Wishes</h2>

        <p className="wishes-intro">
          Share a little Christmas magic!
          Write your heartfelt wishes and spread joy to everyone.
        </p>

        <form className="wishes-form" onSubmit={handleSubmit}>

          <FaEnvelopeOpenText className="wishes-icon" />

          <h3>Send Your Christmas Wish</h3>

          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <textarea
            placeholder="Write your Christmas wish..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows="4"
          />

          <button type="submit">
            Share Your Wish <FaHeart />
          </button>

        </form>

        {wishes.length > 0 && (
          <div className="wishes-list">

            <h3>Beautiful Wishes ❤️</h3>

            <div className="wishes-grid">
              {wishes.map((wish, index) => (
                <div className="wish-card" key={index}>
                  <FaHeart />
                  <p>"{wish.message}"</p>
                  <span>— {wish.name}</span>
                </div>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  )
}

export default Wishes

