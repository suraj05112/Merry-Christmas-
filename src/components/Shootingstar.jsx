
import React from 'react'

const ShootingStars = () => {
  return (
    <div className="shooting-stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className="shooting-star"
          style={{
            top: `${10 + index * 15}%`,
            animationDelay: `${index * 2.5}s`
          }}
        />
      ))}
    </div>
  )
}

export default ShootingStars
