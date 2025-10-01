"use client"
import { useState } from "react"
import { shuffleArray } from "@/lib/random"
import { words } from "@/lib/data"

type Card = { id: number; word: string; flipped: boolean; matched: boolean }

export default function Memory6x6() {
  const [cards, setCards] = useState<Card[]>(() => {
    // 18 unique words → 36 cards
    const selected = shuffleArray(words).slice(0, 18)
    const pair = [...selected, ...selected]
    return shuffleArray(pair).map((word, idx) => ({
      id: idx,
      word,
      flipped: false,
      matched: false,
    }))
  })
  const [flipped, setFlipped] = useState<number[]>([])

  function handleFlip(id: number) {
    if (flipped.length === 2) return
    setCards(prev =>
      prev.map(c => (c.id === id ? { ...c, flipped: true } : c))
    )
    setFlipped(prev => [...prev, id])
  }

  if (flipped.length === 2) {
    setTimeout(() => {
      const [a, b] = flipped
      setCards(prev => {
        if (prev[a].word === prev[b].word) {
          return prev.map(c =>
            [a, b].includes(c.id) ? { ...c, matched: true } : c
          )
        }
        return prev.map(c =>
          [a, b].includes(c.id) ? { ...c, flipped: false } : c
        )
      })
      setFlipped([])
    }, 1000)
  }

  return (
    <div>
      <h2 className="text-xl mb-4">Memory 6x6</h2>
      <div className="grid grid-cols-6 gap-2">
        {cards.map(card => (
          <button
            key={card.id}
            disabled={card.matched}
            onClick={() => handleFlip(card.id)}
            className="p-4 border rounded shadow h-16 flex items-center justify-center bg-white"
          >
            {card.flipped || card.matched ? card.word : "?"}
          </button>
        ))}
      </div>
    </div>
  )
}
