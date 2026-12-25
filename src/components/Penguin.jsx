
import React from 'react'
import penguin from '../assets/penguin.png'

const Penguin = () => {
  return (
    <div className="penguin-container">
      <img  
        src={penguin}
        alt="Christmas Penguin"
        className="penguin-img"
      />
    </div>
  )
}

export default Penguin
