
import React, { useState } from 'react'
import { FaGift, FaStar } from 'react-icons/fa'

const giftData = [
  {
    id: 1,
    title: 'A Little Happiness',
    message: 'May your days be filled with laughter, love and beautiful memories! ❤️'
  },
  {
    id: 2,
    title: 'A Christmas Wish',
    message: 'Wishing you a magical Christmas filled with peace and endless joy! ✨'
  },
  {
    id: 3,
    title: 'A Special Surprise',
    message: 'The greatest gift is sharing happiness with the people you love! 🎄'
  }
]

const Gifts = () => {
  const [openedGift, setOpenedGift] = useState(null)

  const openGift = (gift) => {
    setOpenedGift(gift)
  }

  return (
    <section className="gifts-section" id="gifts">

      <div className="gifts-overlay"></div>

      <div className="gifts-content">

        <p className="gifts-subtitle">
          ✨ A SURPRISE JUST FOR YOU ✨
        </p>

        <h2>Magical Christmas Gifts</h2>

        <p className="gifts-intro">
          Every gift holds a little surprise.
          Choose a present and discover your Christmas message!
        </p>

        <div className="gifts-grid">
          {giftData.map((gift) => (
            <button
              className="gift-card"
              key={gift.id}
              onClick={() => openGift(gift)}
              aria-label={`Open ${gift.title}`}
            >
              <FaGift className="gift-icon" />
              <span>Click to Open</span>
            </button>
          ))}
        </div>

        {openedGift && (
          <div className="gift-message">
            <FaStar className="gift-star" />

            <h3>{openedGift.title}</h3>

            <p>{openedGift.message}</p>

            <button onClick={() => setOpenedGift(null)}>
              Close Surprise
            </button>
          </div>
        )}

      </div>
    </section>
  )
}

export default Gifts
