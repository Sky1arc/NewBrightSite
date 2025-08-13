import { useEffect, useState } from 'react'
import Link from 'next/link'

type Card = { id: string }
type Deck = { id: string; name: string; category?: string; cards: Card[] }

export default function Home() {
  const [decks, setDecks] = useState<Deck[]>([])

  useEffect(() => {
    fetch('/api/decks')
      .then(r => r.json())
      .then(setDecks)
  }, [])

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">OT Deck Game</h1>
      <p className="mt-2 text-gray-600">Choose a deck to start an activity.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {decks.map(deck => (
          <Link key={deck.id} href={`/deck/${deck.id}`} className="p-4 border rounded-lg hover:shadow">
            <h2 className="font-semibold">{deck.name}</h2>
            <p className="text-sm text-gray-500">{deck.category || 'General'}</p>
            <p className="mt-2 text-xs">{deck.cards.length} activities</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
