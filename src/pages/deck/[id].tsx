import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

type Card = { id: string; title: string; description?: string }

type Deck = { id: string; name: string; cards: Card[] }

export default function DeckPage() {
  const router = useRouter()
  const { id } = router.query
  const [deck, setDeck] = useState<Deck | null>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!id) return
    fetch(`/api/decks/${id}`)
      .then(r => r.json())
      .then(setDeck)
  }, [id])

  if (!deck) return <div className="p-6">Loading...</div>

  const card = deck.cards[index]
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">{deck.name}</h1>
      <div className="mt-6 p-6 border rounded-lg">
        <h2 className="text-xl font-semibold">{card.title}</h2>
        <p className="mt-2 text-gray-600">{card.description}</p>
      </div>

      <div className="flex gap-2 mt-4">
        <button onClick={() => setIndex(i => Math.max(0, i - 1))} disabled={index === 0} className="px-4 py-2 border rounded">Prev</button>
        <button onClick={() => setIndex(i => Math.min(deck.cards.length - 1, i + 1))} disabled={index === deck.cards.length - 1} className="px-4 py-2 border rounded">Next</button>
        <button onClick={() => setIndex(Math.floor(Math.random() * deck.cards.length))} className="px-4 py-2 border rounded">Random</button>
      </div>
    </div>
  )
}
