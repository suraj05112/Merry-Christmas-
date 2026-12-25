
import React from 'react'

const Snowfall = () => {
  return (
    <div className="snowfall">
      {Array.from({ length: 60 }).map((_, index) => (
        <span
          key={index}
          className="snowflake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${5 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 8}s`,
            fontSize: `${8 + Math.random() * 12}px`
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}

export default Snowfall
