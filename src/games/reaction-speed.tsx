// src/games/reaction-speed.tsx
"use client"
import { useState, useEffect } from "react"

export default function ReactionSpeed() {
  const [ready, setReady] = useState(false)
  const [time, setTime] = useState<number | null>(null)
  const [start, setStart] = useState(0)

  const startTest = () => {
    setTime(null)
    const delay = 1000 + Math.random() * 3000
    setReady(false)
    setTimeout(() => {
      setReady(true)
      setStart(performance.now())
    }, delay)
  }

  const handleClick = () => {
    if (!ready) return alert("Too soon!")
    const end = performance.now()
    setTime(end - start)
    setReady(false)
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Reaction Speed Test</h2>
      <button
        onClick={ready ? handleClick : startTest}
        className={`px-6 py-4 text-white rounded text-lg ${
          ready ? "bg-green-600" : "bg-blue-600"
        }`}
      >
        {ready ? "Click!" : "Start Test"}
      </button>
      {time && (
        <p className="mt-4 text-lg">
          ⏱️ Your reaction time: <b>{time.toFixed(0)} ms</b>
        </p>
      )}
    </div>
  )
}
