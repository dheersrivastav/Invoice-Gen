import React, { useEffect, useState } from 'react'

const images = [
  '/assets/login.png',
  '/assets/signup.png',
  '/assets/slider1.jpg'
]

export default function Slider() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1)%images.length), 2500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden">
      {images.map((src, i) => (
        <img key={i} src={src} alt="" className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i===idx?'opacity-100':'opacity-0'}`} />
      ))}
    </div>
  )
}
