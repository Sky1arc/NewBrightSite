// src/games/balance-match.tsx
"use client"
import { useState } from "react"

export default function BalanceMatch() {
  const randomWeight = () => Math.floor(Math.random() * 5) + 1
  const [left, setLeft] = useState(randomWeight())
  const [right, setRight] = useState(randomWeight())

  const adjust = (side: "left" | "right", amount: number) => {
    if (side === "left") setLeft(left + amount)
    else setRight(right + amount)
  }

  const balanced = left === right

  const reset = () => {
    setLeft(randomWeight())
    setRight(randomWeight())
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Balance the Weights</h2>

      <div className="flex justify-center gap-6 items-center mb-4">
        <div className="text-lg">
          ⚖️ Left: {left}
          <div className="mt-2">
            <button onClick={() => adjust("left", 1)} className="px-2 py-1 bg-gray-200 rounded mx-1">
              +1
            </button>
            <button onClick={() => adjust("left", -1)} className="px-2 py-1 bg-gray-200 rounded mx-1">
              -1
            </button>
          </div>
        </div>

        <div className="text-lg">
          Right: {right} ⚖️
          <div className="mt-2">
            <button onClick={() => adjust("right", 1)} className="px-2 py-1 bg-gray-200 rounded mx-1">
              +1
            </button>
            <button onClick={() => adjust("right", -1)} className="px-2 py-1 bg-gray-200 rounded mx-1">
              -1
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 font-medium">
        {balanced ? "✅ Balanced perfectly!" : "⚖️ Keep adjusting..."}
      </p>

      <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        Randomize Again
      </button>
    </div>
  )
}
