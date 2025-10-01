// src/games/obstacle-dodge.tsx
"use client"
import { useState, useEffect } from "react"

export default function ObstacleDodge() {
  const [playerPos, setPlayerPos] = useState(1)
  const [obstacle, setObstacle] = useState(Math.floor(Math.random() * 3))
  const [score, setScore] = useState(0)
  const [gameOver, setGameOver] = useState(false)

  // Move obstacle
  useEffect(() => {
    if (gameOver) return
    const interval = setInterval(() => {
      const next = Math.floor(Math.random() * 3)
      setObstacle(next)
      if (next === playerPos) setGameOver(true)
      else setScore((s) => s + 1)
    }, 1000 + Math.random() * 500)
    return () => clearInterval(interval)
  }, [playerPos, gameOver])

  const move = (dir: "left" | "right") => {
    setPlayerPos((p) => Math.max(0, Math.min(2, p + (dir === "left" ? -1 : 1))))
  }

  const reset = () => {
    setGameOver(false)
    setScore(0)
    setObstacle(Math.floor(Math.random() * 3))
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Obstacle Dodge</h2>

      <div className="flex justify-center gap-3 mb-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`w-16 h-16 border rounded-md flex items-center justify-center ${
              i === obstacle ? "bg-red-500" : "bg-gray-200"
            }`}
          >
            {i === playerPos && <span className="text-xl">🧍</span>}
          </div>
        ))}
      </div>

      <div className="space-x-2">
        <button onClick={() => move("left")} className="px-3 py-2 bg-gray-300 rounded">
          ⬅️
        </button>
        <button onClick={() => move("right")} className="px-3 py-2 bg-gray-300 rounded">
          ➡️
        </button>
      </div>

      <p className="mt-4 text-lg">Score: {score}</p>
      {gameOver && (
        <div className="mt-4">
          <p className="text-red-600 font-semibold">💥 You were hit!</p>
          <button onClick={reset} className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
            Try Again
          </button>
        </div>
      )}
    </div>
  )
}
