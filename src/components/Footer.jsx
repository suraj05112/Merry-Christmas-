
import React from 'react'
import {
  FaSnowflake,
  FaInstagram,
  FaGithub,
  FaLinkedin,
  FaArrowUp
} from 'react-icons/fa'

const Footer = () => {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <footer className="footer-section">

      <div className="footer-content">

        <h2>
          <FaSnowflake /> Aurora Christmas
        </h2>

        <p className="footer-quote">
          "May your days be merry, bright and filled with magic."
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#traditions">Traditions</a>
          <a href="#delights">Delights</a>
          <a href="#around-world">Explore World</a>
          <a href="#wishes">Wishes</a>
        </div>

        <div className="footer-socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
        </div>

        <button className="back-to-top" onClick={goToTop}>
          Back to Top <FaArrowUp />
        </button>

        <div className="footer-bottom">
          <p>© 2026 Aurora Christmas. Made with ❤️ and Christmas magic.</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer
