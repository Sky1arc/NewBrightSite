"use client"
import { useState } from "react"
import { shuffleArray } from "@/lib/random"

const stories = [
  ["Wake up", "Brush teeth", "Eat breakfast", "Go to school"],
  ["Plant seed", "Water plant", "Plant grows", "Pick fruit"],
  ["Mix flour", "Bake cake", "Frost cake", "Eat cake"],
]

export default function StorySequence() {
  const [story] = useState(() => shuffleArray(stories)[0])
  const [shuffled, setShuffled] = useState(() =>
    shuffleArray(story).map((step, i) => ({ id: i, step }))
  )
  const [dragging, setDragging] = useState<number | null>(null)
  const [message, setMessage] = useState("")

  function handleDragStart(index: number) {
    setDragging(index)
  }

  function handleDrop(index: number) {
    if (dragging === null) return
    const copy = [...shuffled]
    const [removed] = copy.splice(dragging, 1)
    copy.splice(index, 0, removed)
    setShuffled(copy)
    setDragging(null)

    // check if correct order
    const current = copy.map(c => c.step)
    const correct = story.every((s, i) => s === current[i])
    if (correct) setMessage("✅ Correct sequence!")
  }

  return (
    <div>
      <h2 className="text-xl mb-4">Arrange the story in order</h2>
      <ul className="space-y-2">
        {shuffled.map((item, i) => (
          <li
            key={item.id}
            draggable
            onDragStart={() => handleDragStart(i)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(i)}
            className="p-3 border rounded bg-white shadow cursor-move"
          >
            {item.step}
          </li>
        ))}
      </ul>
      {message && <p className="mt-4">{message}</p>}
    </div>
  )
}
