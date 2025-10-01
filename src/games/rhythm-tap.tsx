// src/games/rhythm-tap.tsx
"use client"
import { useState, useEffect } from "react"

export default function RhythmTap() {
  const [active, setActive] = useState(false)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setTime((t) => t + 1), 1000)
    const spawner = setInterval(() => {
      setActive(true)
      setTimeout(() => setActive(false), 600)
    }, 1500)
    return () => {
      clearInterval(timer)
      clearInterval(spawner)
    }
  }, [])

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Rhythm Tap</h2>
      <p className="mb-4 text-gray-600">Tap when the circle lights up!</p>
      <div
        onClick={() => active && setScore((s) => s + 1)}
        className={`w-24 h-24 mx-auto rounded-full cursor-pointer ${
          active ? "bg-green-500" : "bg-gray-300"
        }`}
      />
      <p className="mt-4 text-lg">Score: {score}</p>
      <p className="text-sm text-gray-500">Time: {time}s</p>
    </div>
  )
}
