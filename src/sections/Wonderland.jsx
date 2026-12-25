
import React from 'react'
import wonderlandBg from '../assets/wonderland-bg.png'

import Snowman from '../components/Snowman'
import Penguin from '../components/Penguin'
import Gingerbread from '../components/Gingerbread'

import Reindeer from '../components/Reindeer'
import Elf from '../components/Elf'
import PolarBear from '../components/PolarBear'


const Wonderland = () => {
  return (
    <section
      className="wonderland-section"
      id="wonderland"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(16, 27, 61, 0.45),
            rgba(16, 27, 61, 0.60)
          ),
          url(${wonderlandBg})
        `
      }}
    >
      <div className="wonderland-heading">
        <p>✨ ENTER THE MAGIC ✨</p>
        <h2>Christmas Wonderland</h2>
        <span>
          A little world filled with Christmas magic and joy.
        </span>
      </div>
       <div className="wonderland-scene">
  <Snowman />
  <Penguin />
  <Gingerbread />
 
  <Reindeer />
  <Elf />
  <PolarBear />
 
</div>
    </section>
  )
}

export default Wonderland
