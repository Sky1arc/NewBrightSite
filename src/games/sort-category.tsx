"use client"
import { useState } from "react"
import { animals, fruits } from "@/lib/data"
import { pickRandom, shuffleArray } from "@/lib/random"

export default function SortCategory() {
  const pool = shuffleArray([...animals, ...fruits]).slice(0, 4)
  const [items, setItems] = useState(pool)
  const [correct, setCorrect] = useState(0)

  function handleSort(item: string, category: "animal" | "fruit") {
    if (
      (animals.includes(item) && category === "animal") ||
      (fruits.includes(item) && category === "fruit")
    ) {
      setCorrect(c => c + 1)
      setItems(items.filter(i => i !== item))
    }
  }

  return (
    <div>
      <h2 className="text-xl mb-4">Sort into Animal or Fruit</h2>
      <div className="flex gap-4">
        {items.map((item, idx) => (
          <div key={idx} className="p-2 border rounded shadow bg-white">
            <p>{item}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => handleSort(item, "animal")} className="px-2 py-1 bg-blue-600 text-white rounded">Animal</button>
              <button onClick={() => handleSort(item, "fruit")} className="px-2 py-1 bg-green-600 text-white rounded">Fruit</button>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4">Correct: {correct}</p>
    </div>
  )
}
