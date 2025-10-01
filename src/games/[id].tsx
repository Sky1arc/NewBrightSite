// /pages/games/[id].tsx
"use client"
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { prisma } from "@/lib/prisma";

export async function getServerSideProps(context: any) {
  const { id } = context.params;

  const card = await prisma.card.findUnique({
    where: { id },
    include: { deck: true },
  });

  if (!card) {
    return { notFound: true };
  }

  return {
    props: { card },
  };
}

export default function GamePage({ card }: any) {
  const [GameComponent, setGameComponent] = useState<any>(null);

  useEffect(() => {
    if (card?.deck?.type && card?.slug) {
      const loadGame = async () => {
        try {
          const mod = await import(`@/games/${card.deck.type}${card.slug}`);
          setGameComponent(() => mod.default);
        } catch (err) {
          console.error("Game not found:", err);
        }
      };
      loadGame();
    }
  }, [card?.deck?.type, card?.slug]);

  if (!GameComponent) return <div>Loading {card?.slug}...</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{card.deck.name} - {card.slug}</h1>
      <GameComponent />
    </div>
  );
}
