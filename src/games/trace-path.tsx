// src/games/trace-path.tsx
"use client"
import { useState } from "react"

export default function TracePath() {
  const [progress, setProgress] = useState(0)
  const [completed, setCompleted] = useState(false)
  const path = Array(5 + Math.floor(Math.random() * 5)).fill(0) // random length 5–9

  const handleTrace = () => {
    setProgress((p) => {
      const newProgress = p + 1
      if (newProgress >= path.length) setCompleted(true)
      return newProgress
    })
  }

  const reset = () => {
    setProgress(0)
    setCompleted(false)
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Trace the Path</h2>
      <p className="mb-3 text-gray-600">
        Follow the circles in order to complete the path!
      </p>

      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        {path.map((_, i) => (
          <div
            key={i}
            className={`w-10 h-10 rounded-full border-2 cursor-pointer ${
              i < progress ? "bg-green-400" : "bg-gray-200"
            }`}
            onClick={i === progress ? handleTrace : undefined}
          />
        ))}
      </div>

      {completed && <p className="mt-4 text-green-600 font-semibold">✅ Path Traced!</p>}
      <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        New Path
      </button>
    </div>
  )
}
