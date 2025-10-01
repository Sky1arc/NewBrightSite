// src/components/Navbar.tsx
import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold hover:text-gray-300">
          ELMS Minigames
        </Link>

        {/* Navigation Links */}
        <div className="flex space-x-6">
          <Link href="/decks" className="hover:text-gray-300">
            Decks
          </Link>
          <Link href="/about" className="hover:text-gray-300">
            About
          </Link>
        </div>
      </div>
    </nav>
  )
}
