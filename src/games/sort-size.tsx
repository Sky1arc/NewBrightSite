"use client"
import { useState } from "react"
import { numbers } from "@/lib/data"
import { shuffleArray } from "@/lib/random"

export default function SortSize() {
  const [items, setItems] = useState(() => shuffleArray(numbers).slice(0, 4))
  const [sorted, setSorted] = useState<number[]>([])

  function handleSelect(num: number) {
    const next = [...sorted, num]
    setSorted(next)
    setItems(items.filter(n => n !== num))
  }

  const isCorrect =
    sorted.length === 4 &&
    sorted.every((n, i, arr) => i === 0 || arr[i - 1] <= n)

  return (
    <div>
      <h2 className="text-xl mb-4">Order numbers from smallest to largest</h2>
      <div className="flex gap-2">
        {items.map((n, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(n)}
            className="p-4 border rounded bg-white shadow"
          >
            {n}
          </button>
        ))}
      </div>
      <div className="flex gap-2 mt-4">
        {sorted.map((n, idx) => (
          <span key={idx} className="px-3 py-2 border bg-gray-100">
            {n}
          </span>
        ))}
      </div>
      {isCorrect && <p className="mt-4">✅ Correct order!</p>}
    </div>
  )
}
