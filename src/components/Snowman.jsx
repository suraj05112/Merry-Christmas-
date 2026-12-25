
import React from 'react'
import snowman from '../assets/snowman.png'

const Snowman = () => {
  return (
    <div className="snowman-container">
      <img
        src={snowman}
        alt="Christmas Snowman"
        className="snowman-image"
      />
    </div>
  )
}

export default Snowman
