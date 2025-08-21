
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>UDL Cognitive Games</h1>
      <p>Select a game to start:</p>
      <ul>
        <li><Link href="/games/memory">Memory Game</Link></li>
        <li><Link href="/games/sorting">Sorting Game</Link></li>
        <li><Link href="/games/shapes">Shape Matching</Link></li>
        <li><Link href="/games/sequencing">Sequencing Game</Link></li>
      </ul>
    </main>
  )
}
    