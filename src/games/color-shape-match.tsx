"use client"
import { useState } from "react"

// define shapes and colors right here
const shapes = ["Circle", "Square", "Triangle", "Star"]
const colors = ["red", "blue", "green", "yellow"]

// simple helpers
function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}
function shuffleArray<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function ColorShapeMatch() {
  const [options] = useState(() =>
    shuffleArray(
      Array.from({ length: 4 }, () => {
        const shape = pickRandom(shapes)
        const color = pickRandom(colors)
        return { shape, color }
      })
    )
  )
  const [target] = useState(() => pickRandom(options))
  const [message, setMessage] = useState("")

  function handleClick(opt: { shape: string; color: string }) {
    if (opt.shape === target.shape && opt.color === target.color) {
      setMessage("✅ Correct!")
    } else {
      setMessage("❌ Try again!")
    }
  }

  return (
    <div>
      <h2 className="text-xl mb-4">
        Find the {target.color} {target.shape}
      </h2>
      <div className="grid grid-cols-2 gap-4">
        {options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleClick(opt)}
            className="p-6 border rounded shadow text-white font-semibold"
            style={{ backgroundColor: opt.color }}
          >
            {opt.shape}
          </button>
        ))}
      </div>
      {message && <p className="mt-4">{message}</p>}
    </div>
  )
}
