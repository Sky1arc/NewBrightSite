// src/app/games/[slug]/page.tsx
import { notFound } from "next/navigation"
import dynamic from "next/dynamic"
import { prisma } from "@/lib/prisma"

interface GamePageProps {
  params: { slug: string }
}

export default async function GamePage({ params }: GamePageProps) {
  // 🔹 Lookup card by slug
  const card = await prisma.card.findUnique({
    where: { slug: params.slug },
    include: { deck: true },
  })

  if (!card) {
    notFound()
  }

  // 🔹 Dynamically load game component (client-only)
  const GameComponent = dynamic(
    () => import(`@/games/${params.slug}`),
    { ssr: false }
  )

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        {card.deck.name}: {card.name}
      </h1>
      <GameComponent />
    </div>
  )
}
