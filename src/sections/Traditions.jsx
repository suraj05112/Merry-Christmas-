
import React from 'react'
import {
  FaTree,
  FaGift,
  FaSocks,
  FaMusic
} from 'react-icons/fa'

const traditions = [
  {
    icon: <FaTree />,
    title: 'Decorating the Tree',
     image: 'https://www.pequeplanmadrid.es/images/thumbs/especial-navidad-2025---teatro-musical-infantil-%E2%80%93--0140498_1200.jpeg',
    description: 'Brighten the Christmas tree with sparkling lights, colourful ornaments and beautiful stars.'
  },
  {
    icon: <FaGift />,
    title: 'Exchanging Gifts',
    image: 'https://kmusestyle.com/images/seasons/christmas-gifts.webp',
    description: 'Share happiness and love by giving thoughtful gifts to family and friends.'
  },
  {
    icon: <FaSocks />,
    title: 'Christmas Stockings',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=900',
    description: 'Hang festive stockings and fill them with little surprises and sweet treats.'
  },
  {
    icon: <FaMusic />,
    title: 'Christmas Carols',
     image: 'https://artgharana.com/uploads/1768799460043-64ee401c-f475-409d-b4b9-5ff1230adbab.png',
    description: 'Celebrate the season with joyful Christmas songs and beautiful melodies.'
  }
]
const Traditions = () => {
  return (
    <section
  className="traditions-section"
  id="traditions"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(16, 27, 61, 0.45),
        rgba(16, 27, 61, 0.70)
      ),
      url("https://st1.uvnimg.com/19/64/d8980e5e4a3bb5a63b711bc7c8d7/arbol-de-navidad-en-fondo-azul.jpg")
    `
  }}
>

      <div className="traditions-overlay"></div>

      <div className="traditions-content">

        <p className="traditions-subtitle">
          ✨ THE JOY OF GIVING & SHARING ✨
        </p>

        <h2>Christmas Traditions</h2>

        <p className="traditions-intro">
          Celebrate the beautiful traditions that make Christmas
          a season filled with love, joy and unforgettable memories.
        </p>

        <div className="traditions-grid">
  {traditions.map((item, index) => (
    <div
      className="tradition-card"
      key={index}
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(16, 27, 61, 0.35),
            rgba(16, 27, 61, 0.85)
          ),
          url("${item.image}")
        `
      }}
    >
      <div className="tradition-icon">
        {item.icon}
      </div>

      <h3>{item.title}</h3>

      <p>{item.description}</p>
    </div>
  ))}
</div>

      </div>
    </section>
  )
}

export default Traditions
