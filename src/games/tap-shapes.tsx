// src/games/tap-shapes.tsx
"use client"
import { useState, useEffect } from "react"

export default function TapShapes() {
  const colors = ["red", "blue", "green", "yellow", "purple"]
  const [target, setTarget] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    randomize()
  }, [])

  const randomize = () => {
    setTarget(colors[Math.floor(Math.random() * colors.length)])
    setMessage("")
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">
        Tap the <span className="capitalize">{target}</span> circle!
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {colors.map((color) => (
          <button
            key={color}
            className="w-20 h-20 rounded-full"
            style={{ background: color }}
            onClick={() =>
              setMessage(color === target ? "✅ Correct!" : "❌ Try again!")
            }
          />
        ))}
      </div>
      <p className="mt-4">{message}</p>
      <button
        onClick={randomize}
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Next Round
      </button>
    </div>
  )
}
