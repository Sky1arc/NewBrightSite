// src/app/decks/page.tsx
import Link from "next/link"
import { prisma } from "@/lib/prisma"

export default async function DecksPage() {
  const decks = await prisma.deck.findMany({
    include: { _count: { select: { cards: true } } },
    orderBy: { name: "asc" },
  })

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Decks</h1>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {decks.map((deck) => (
          <li key={deck.id} className="border rounded-lg p-4 shadow bg-white">
            <h2 className="text-xl font-semibold mb-2">{deck.name}</h2>
            <p className="mb-4 text-sm text-gray-600">
              {deck._count.cards} game{deck._count.cards !== 1 && "s"}
            </p>
            <Link
              href={`/decks/${deck.id}`}
              className="inline-block px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              View Deck
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
