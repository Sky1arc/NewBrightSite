import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

type Card = { id: string; title: string; description?: string; gameType?: string; difficulty: number }
type Deck = { id: string; name: string; cards: Card[] }

const cognitiveGames = [
  { title: "Color Shape Match", level: "Easy", href: "/games/cognitive/color-shape-match" },
  { title: "Memory Flip 2x2", level: "Easy", href: "/games/cognitive/memory-2x2" },
  { title: "Sorting: Big vs Small", level: "Easy", href: "/games/cognitive/sort-size" },
  { title: "Sequence Builder (2-step)", level: "Easy", href: "/games/cognitive/sequence-2" },
  { title: "Memory Flip 4x4", level: "Intermediate", href: "/games/cognitive/memory-4x4" },
  { title: "Sorting by Category", level: "Intermediate", href: "/games/cognitive/sort-category" },
  { title: "3-Step Sequencing", level: "Intermediate", href: "/games/cognitive/sequence-3" },
  { title: "Pattern Completion", level: "Intermediate", href: "/games/cognitive/pattern" },
  { title: "Advanced Memory 6x6", level: "Hard", href: "/games/cognitive/memory-6x6" },
  { title: "Story Sequencing (with distractors)", level: "Hard", href: "/games/cognitive/story-sequence" },
]

export default function DeckPage() {
  const router = useRouter()
  const { id } = router.query as { id: string }
  const [deck, setDeck] = useState<Deck | null>(null)

  useEffect(() => {
    if (!id) return
    fetch(`/api/decks/${id}`).then(r => r.json()).then(setDeck)
  }, [id])

  const isCognitive = useMemo(() => deck?.name?.toLowerCase().includes('cognitive') ?? false, [deck?.name])

  if (!deck) return <div className="p-6">Loading...</div>

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold">{deck.name}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
        {deck.cards.map(card => (
          <div key={card.id} className="p-4 border rounded-lg">
            <div className="font-semibold">{card.title}</div>
            <div className="text-sm text-gray-600">{card.description}</div>
            <div className="text-xs mt-1">Difficulty: {card.difficulty}</div>
          </div>
        ))}
      </div>

      {isCognitive && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold">Cognitive Activities</h2>
          <p className="text-sm text-gray-600">Aligned with UDL, ordered by difficulty.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-3">
            {cognitiveGames.map(g => (
              <Link key={g.href} href={g.href} className="p-4 border rounded-lg hover:shadow">
                <div className="font-semibold">{g.title}</div>
                <div className="text-xs text-gray-500">{g.level}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
