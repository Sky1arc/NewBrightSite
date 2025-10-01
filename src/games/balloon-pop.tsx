// src/games/balloon-pop.tsx
"use client"
import { useState } from "react"

export default function BalloonPop() {
  const [balloons, setBalloons] = useState(
    Array(5)
      .fill(0)
      .map((_, i) => ({ id: i, popped: false }))
  )

  const pop = (id: number) => {
    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    )
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Pop all the balloons!</h2>
      <div className="flex justify-center flex-wrap gap-4">
        {balloons.map((b) => (
          <button
            key={b.id}
            className={`w-16 h-20 rounded-full ${
              b.popped ? "bg-gray-300" : "bg-red-400"
            }`}
            onClick={() => pop(b.id)}
          >
            {b.popped ? "🎈" : ""}
          </button>
        ))}
      </div>
    </div>
  )
}
