import React from 'react'
import elfImg from '../assets/elf.png'

const Elf = () => {
  return (
    <div className="elf-container">
      <img
        src={elfImg}
        alt="Christmas Elf"
        className="elf-img"
      />
    </div>
  )
}

export default Elf