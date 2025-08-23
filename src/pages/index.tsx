import Link from 'next/link'

export default function Home(){
  const items = [
    { href:'/games/cognitive/color-shape-match', label:'Color & Shape Match (DB random)'},
    { href:'/games/cognitive/memory-2x2', label:'Memory 2x2 (DB random)'},
    { href:'/games/cognitive/memory-4x4', label:'Memory 4x4 (DB random)'},
    { href:'/games/cognitive/memory-6x6', label:'Memory 6x6 (DB random + hint/timer)'},
    { href:'/games/cognitive/sort-size', label:'Sort by Size (DB, reset, labels)'},
    { href:'/games/cognitive/sort-category', label:'Sort by Category (DB, reset, labels)'},
    { href:'/games/cognitive/sequence-2', label:'Sequencing 2-step (DB scenarios)'},
    { href:'/games/cognitive/sequence-3', label:'Sequencing 3-step (DB scenarios)'},
  ]
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Cognitive Activities (UDL · DB-Driven)</h1>
      <p className="text-gray-600 mb-6">Pick an activity to begin.</p>
      <ul className="space-y-2">
        {items.map(i=> (
          <li key={i.href}>
            <Link className="block p-3 border rounded hover:bg-gray-50" href={i.href}>{i.label}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
