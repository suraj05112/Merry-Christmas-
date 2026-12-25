
import React from 'react'
import { FaStar, FaHeart, FaDove } from 'react-icons/fa'

const ChristmasStory = () => {
  return (
    <section
  className="story-section"
  id="story"
  style={{
    backgroundImage: `
      linear-gradient(
        rgba(16, 27, 61, 0.55),
        rgba(16, 27, 61, 0.75)
      ),
     url('https://images.rawpixel.com/image_social_landscape/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI2LTAxL3NyLWltYWdlLTA2MDEyMDI2LWFkajA1LXMtMTE0Ml8xLmpwZw.jpg')
    `
  }}
>

      <div className="story-overlay"></div>

      <div className="story-content">

        <p className="story-subtitle">
          ✨ THE TRUE MEANING OF CHRISTMAS ✨
        </p>

        <h2>The Christmas Story</h2>

        <p className="story-intro">
          A story of love, hope, kindness and the joy of giving.
          Discover the beautiful meaning behind this special celebration.
        </p>

        <div className="story-card">

          <div className="story-icon">
            <FaStar />
          </div>

          <h3>A Story of Hope and Love</h3>

          <p>
            Christmas celebrates the birth of Jesus Christ in Bethlehem.
            According to Christian tradition, Mary and Joseph travelled
            to Bethlehem, where Jesus was born in a humble stable.
            His birth represents hope, peace and God's love for humanity.
          </p>

          <p>
            Over time, Christmas became a celebration shared around
            the world through beautiful traditions, music, decorations
            and acts of kindness.
          </p>

          <div className="story-values">
            <div>
              <FaHeart />
              <span>Love</span>
            </div>

            <div>
              <FaStar />
              <span>Hope</span>
            </div>

            <div>
              <FaDove />
              <span>Peace</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default ChristmasStory

