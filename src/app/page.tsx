// src/app/page.tsx
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="text-center py-10">
      <h1 className="text-3xl font-bold mb-4">Welcome to ELMS Minigames</h1>
      <p className="mb-6">Select a deck to start playing occupational therapy games.</p>
      <Link
        href="/decks"
        className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Browse Decks
      </Link>
    </div>
  )
}
