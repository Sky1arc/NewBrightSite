
import { useEffect, useState } from 'react'

interface Card {
  id: number
  value: string
  flipped: boolean
  matched: boolean
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([])
  const [flipped, setFlipped] = useState<number[]>([])

  useEffect(() => {
    const values = ["🍎","🍌","🍇","🍊"]
    const doubled = [...values, ...values]
    const shuffled = doubled.sort(() => Math.random() - 0.5)
    setCards(shuffled.map((val, idx) => ({
      id: idx,
      value: val,
      flipped: false,
      matched: false,
    })))
  }, [])

  const flipCard = (id: number) => {
    if (flipped.length === 2) return
    setCards(prev =>
      prev.map(card =>
        card.id === id ? { ...card, flipped: true } : card
      )
    )
    setFlipped(prev => [...prev, id])
  }

  useEffect(() => {
    if (flipped.length === 2) {
      const [a, b] = flipped
      const cardA = cards.find(c => c.id === a)
      const cardB = cards.find(c => c.id === b)
      if (cardA && cardB && cardA.value === cardB.value) {
        setCards(prev =>
          prev.map(c =>
            c.value === cardA.value ? { ...c, matched: true } : c
          )
        )
      } else {
        setTimeout(() => {
          setCards(prev =>
            prev.map(c =>
              c.id === a || c.id === b ? { ...c, flipped: false } : c
            )
          )
        }, 1000)
      }
      setFlipped([])
    }
  }, [flipped, cards])

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Memory Game</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 80px)", gap: "10px" }}>
        {cards.map(card => (
          <div
            key={card.id}
            onClick={() => !card.flipped && !card.matched && flipCard(card.id)}
            style={{
              width: "80px",
              height: "80px",
              background: card.flipped || card.matched ? "#fff" : "#444",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem",
              cursor: "pointer",
              border: "1px solid #000",
            }}
          >
            {(card.flipped || card.matched) ? card.value : ""}
          </div>
        ))}
      </div>
    </main>
  )
}
    