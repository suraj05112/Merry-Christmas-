
import React from 'react'
import { FaArrowDown, FaSnowflake } from 'react-icons/fa'
import santa from '../assets/santa.png'

const Hero = () => {
  return (
    <section className="hero-section" id="home">

      <div className="hero-content">
        <p className="hero-subtitle">
          <FaSnowflake /> THE MAGIC OF CHRISTMAS
        </p>

        <h1>
          Welcome to <br />
          <span>Aurora Christmas</span>
        </h1>

        <p className="hero-description">
          Step into a magical winter wonderland filled with sparkling lights,
          joyful moments and unforgettable Christmas memories.
        </p>

        <a href="#wonderland" className="hero-button">
          Explore Wonderland
        </a>

        <a href="#wonderland" className="scroll-indicator">
          <FaArrowDown />
          <span>Scroll to discover</span>
        </a>
      </div>

      <img
        src={santa}
        alt="Santa flying with reindeer"
        className="flying-santa"
      />

      <div className="hero-glow"></div>

    </section>
  )
}

export default Hero
