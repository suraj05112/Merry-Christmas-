
import React from 'react'
const worldBg = 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=1920'
const countries = [
  {
    country: 'Germany',
    emoji: '🇩🇪',
    image: 'https://www.uni.lodz.pl/fileadmin/Wydzialy/Wydzial_Filologiczny/AKTUALNO%C5%9ACI_-_MINIATURY/Pozosta%C5%82e/swieta-niemcy.jpeg',
    tradition: 'Famous Christmas markets filled with handmade decorations, lights and gingerbread.'
  },
  {
    country: 'United States',
    emoji: '🇺🇸',
    image: 'https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D400%2Cheight%3D265%2Cdpr%3D2/tour_img/4f5b6530a4ad98ec20cf9cc7941425b620517786ec02847b0d764531d2bc3966.jpg',
    tradition: 'Colourful Christmas lights, decorated homes, stockings and Santa Claus.'
  },
  {
    country: 'Japan',
    emoji: '🇯🇵',
    image: 'https://cdn-imgix.headout.com/media/images/735a1500b9f6505a9917b3b04e366110-Christmas-in-Tokyo.jpg',
    tradition: 'Beautiful winter illuminations and special festive celebrations.'
  },
  {
    country: 'Australia',
    emoji: '🇦🇺',
    image: 'https://newtimesmagazine.com/wp-content/uploads/2025/11/57657465485878756gdfgfdgd46767.webp',
    tradition: 'Christmas celebrations during summer, often with outdoor gatherings and beach activities.'
  },
  {
    country: 'India',
    emoji: '🇮🇳',
    image: 'https://curiousindian.in/wp-content/uploads/2025/03/file_000000001e48821194d905b3bc7485d6-750x375.png',
    tradition: 'Church celebrations, glowing stars, decorated trees, plum cakes and family gatherings.'
  },
  {
    country: 'Finland',
    emoji: '🇫🇮',
    image: 'https://www.lot.com/content/dam/lot/lot-com/destination-photos/finlandia/rovaniemi/rovaniemi-santa-village.coreimg.jpg/1749129307937/rovaniemi-santa-village.jpg',
    tradition: 'A snowy Christmas atmosphere and the famous Santa Claus Village in Lapland.'
  }
]

const AroundWorld = () => {
  return (
    <section
  className="world-section"
  id="around-world"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(16, 27, 61, 0.65),
        rgba(16, 27, 61, 0.80)
      ),
      url(${worldBg})
    `
  }}
>

      <div className="world-overlay"></div>

      <div className="world-content">

        <p className="world-subtitle">
          ✨ ONE FESTIVAL, MANY TRADITIONS ✨
        </p>

        <h2>Christmas Around the World</h2>

        <p className="world-intro">
          Travel across the globe and discover the unique
          traditions that make Christmas special in every country.
        </p>

        <div className="world-grid">
          {countries.map((item) => (
            <div
              className="world-card"
              key={item.country}
              style={{
                backgroundImage: `
                  linear-gradient(
                    rgba(16, 27, 61, 0.45),
                    rgba(16, 27, 61, 0.85)
                  ),
                  url(${item.image})
                `
              }}
            >

              <span className="world-flag">{item.emoji}</span>

              <h3>{item.country}</h3>

              <p>{item.tradition}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default AroundWorld
