
import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa'

const ChristmasTree = () => {
  const [glow, setGlow] = useState(false)

  return (
    <div
      className={`christmas-tree ${glow ? 'tree-glowing' : ''}`}
      onClick={() => setGlow(!glow)}
      title="Click the tree to make it glow!"
    >
      <FaStar className="tree-star" />

      <div className="tree-layer layer-one"></div>
      <div className="tree-layer layer-two"></div>
      <div className="tree-layer layer-three"></div>

      <div className="tree-trunk"></div>

      <span className="tree-light light-one"></span>
      <span className="tree-light light-two"></span>
      <span className="tree-light light-three"></span>
      <span className="tree-light light-four"></span>
      <span className="tree-light light-five"></span>
    </div>
  )
}

export default ChristmasTree
