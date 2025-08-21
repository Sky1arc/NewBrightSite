import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'

type Deck = { id: string; name: string }

type Tile = { id: number; value: string; matched: boolean }

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function MatchingGamePage() {
  const router = useRouter()
  const { deckId } = router.query as { deckId: string }
  const [deck, setDeck] = useState<Deck | null>(null)

  useEffect(() => {
    if (!deckId) return
    fetch(`/api/decks/${deckId}`)
      .then(r => r.json())
      .then(d => setDeck({ id: d.id, name: d.name }))
  }, [deckId])

  const isCognitive = useMemo(() => deck?.name?.toLowerCase().includes('cognitive') ?? false, [deck?.name])

  // Guard: only cognitive deck allowed
  if (deck && !isCognitive) {
    return (
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold">Not available</h1>
        <p className="mt-2">The matching game is only available in the Cognitive Skills deck.</p>
      </div>
    )
  }

  // Use static images from /public/shapes
  const images = useMemo(() => [
    "/shapes/circle.svg",
    "/shapes/triangle.svg",
    "/shapes/square.svg",
    "/shapes/star.svg",
    "/shapes/heart.svg",
    "/shapes/lightning.svg",
  ], [])

  const tiles = useMemo<Tile[]>(() => {
    const doubled = images.flatMap((src, i) => [
      { id: i*2, value: src, matched: false },
      { id: i*2+1, value: src, matched: false },
    ])
    return shuffle(doubled)
  }, [images])

  const [flippedIdxs, setFlippedIdxs] = useState<number[]>([])
  const [matchedIds, setMatchedIds] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const handleFlip = (index: number) => {
    if (flippedIdxs.length === 2) return
    if (flippedIdxs.includes(index)) return
    if (matchedIds.includes(tiles[index].id)) return
    setFlippedIdxs(prev => [...prev, index])
  }

  useEffect(() => {
    if (flippedIdxs.length === 2) {
      const [a, b] = flippedIdxs
      setMoves(m => m + 1)
      const same = tiles[a].value === tiles[b].value
      const timeout = setTimeout(() => {
        if (same) {
          setMatchedIds(prev => [...prev, tiles[a].id, tiles[b].id])
        }
        setFlippedIdxs([])
      }, 700)
      return () => clearTimeout(timeout)
    }
  }, [flippedIdxs, tiles])

  const allMatched = matchedIds.length === tiles.length

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Matching Game {deck ? `— ${deck.name}` : ''}</h1>
        <button onClick={() => router.back()} className="px-3 py-2 border rounded-lg">Back</button>
      </div>

      <div className="grid grid-cols-6 gap-3 mt-6">
        {tiles.map((tile, idx) => {
          const flipped = flippedIdxs.includes(idx) || matchedIds.includes(tile.id)
          return (
            <button
              key={tile.id}
              onClick={() => handleFlip(idx)}
              disabled={matchedIds.includes(tile.id)}
              className="aspect-square rounded-lg border flex items-center justify-center"
            >
              {flipped ? <img src={tile.value} alt="" className="w-4/5 h-4/5" /> : <span className="text-2xl">?</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div>Moves: <span className="font-semibold">{moves}</span></div>
        {allMatched && <div className="px-3 py-2 border rounded">Great job! All matched.</div>}
      </div>
    </div>
  )
}
