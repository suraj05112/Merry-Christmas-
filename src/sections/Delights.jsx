
import React from 'react'
import {
  FaBirthdayCake,
  FaCookieBite,
  FaCoffee,
  FaCandyCane
} from 'react-icons/fa'

const delights = [
  {
    icon: <FaBirthdayCake />,
    title: 'Christmas Plum Cake',
    image: 'https://images.slurrp.com/prodrich_article/w41hppe4bfe.webp?height=675&impolicy=slurrp-20210601&width=1200',
    description: 'A rich and delicious fruit cake filled with dry fruits, nuts and festive flavours.',
    tag: 'Christmas Classic'
  },
  {
    icon: <FaCookieBite />,
    title: 'Gingerbread Cookies',
    image: 'https://images.prom.ua/6481088376_w600_h600_idealna-glazur-dlya.jpg',
    description: 'Cute little gingerbread cookies decorated with sweet icing and Christmas designs.',
    tag: 'Sweet Treat'
  },
  {
    icon: <FaCoffee />,
    title: 'Hot Chocolate',
    image: 'https://www.gnawchocolate.co.uk/cdn/shop/articles/Christmas_Hot_Chocolate_df1d2c9b-5a38-49cf-94d1-8a5eeb64b638.jpg?v=1761748808',
    description: 'A warm cup of creamy hot chocolate topped with marshmallows for chilly evenings.',
    tag: 'Winter Favourite'
  },
  {
    icon: <FaCandyCane />,
    title: 'Christmas Sweets',
    image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=900',
    description: 'Colourful candies, cupcakes and delicious festive treats to share with everyone.',
    tag: 'Festive Special'
  }
]

const Delights = () => {
  return (
    <section className="delights-section" id="delights">

      <div className="delights-overlay"></div>

      <div className="delights-content">

        <p className="delights-subtitle">
          ✨ A LITTLE TASTE OF CHRISTMAS ✨
        </p>

        <h2>Christmas Delights</h2>

        <p className="delights-intro">
          Discover the sweetest flavours of Christmas.
          From traditional cakes to warm winter drinks,
          every treat brings a little happiness.
        </p>

      <div className="delights-grid">
  {delights.map((item, index) => (
    <div
      className="delight-card"
      key={index}
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(16, 27, 61, 0.35),
            rgba(16, 27, 61, 0.88)
          ),
          url("${item.image}")
        `
      }}
    >

      <div className="delight-icon">
        {item.icon}
      </div>

      <span className="delight-tag">
        {item.tag}
      </span>

      <h3>{item.title}</h3>

      <p>{item.description}</p>

    </div>
  ))}
</div>
      </div>
    </section>
  )
}

export default Delights

