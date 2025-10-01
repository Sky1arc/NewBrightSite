// src/app/decks/[deck]/page.tsx
import Link from "next/link"
import { prisma } from "@/lib/prisma"

interface DeckPageProps {
  params: { deck: string }
}

export default async function DeckPage({ params }: DeckPageProps) {
  const deck = await prisma.deck.findUnique({
    where: { id: params.deck },
    include: { cards: true },
  })

  if (!deck) {
    return <div className="text-center py-10">Deck not found</div>
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">{deck.name}</h1>

      {deck.cards.length === 0 ? (
        <p className="text-gray-600 text-lg">No games available in this deck yet.</p>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {deck.cards.map((card) => (
            <li key={card.id}>
              <Link
                href={`/games/${card.slug}`}
                className="block border border-gray-200 rounded-xl p-5 shadow-sm bg-white hover:shadow-md hover:bg-gray-50 transition transform hover:-translate-y-1"
              >
                <h2 className="text-lg font-semibold mb-2">{card.name}</h2>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {card.description || "Click to play this activity."}
                </p>
                <div className="flex justify-between text-xs text-gray-500">
                  <span className="font-medium capitalize">
                    Difficulty: {card.difficulty}
                  </span>
                  <span className="text-blue-600 font-semibold">▶ Play</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
