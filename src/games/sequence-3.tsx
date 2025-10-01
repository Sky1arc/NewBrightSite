"use client"
import { useState } from "react"
import { numbers } from "@/lib/data"
import { shuffleArray } from "@/lib/random"

export default function Sequence3() {
  const [seq] = useState(() => shuffleArray(numbers).slice(0, 3).sort())
  const [input, setInput] = useState<number[]>([])

  function handlePick(n: number) {
    setInput([...input, n])
  }

  const isCorrect =
    input.length === 3 && input.every((n, i) => n === seq[i])

  return (
    <div>
      <h2 className="text-xl mb-4">Select numbers in order (3 steps)</h2>
      <div className="flex gap-2 mb-4">
        {shuffleArray(seq).map((n, i) => (
          <button
            key={i}
            onClick={() => handlePick(n)}
            className="p-4 border rounded bg-white"
          >
            {n}
          </button>
        ))}
      </div>
      {isCorrect && <p>✅ Correct order!</p>}
    </div>
  )
}
