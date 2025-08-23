// /pages/games/[id].tsx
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
    if (card?.gameType) {
      const loadGame = async () => {
        try {
          const mod = await import(`../../games/cognitive/${card.gameType}`);
          setGameComponent(() => mod.default);
        } catch (err) {
          console.error("Game not found:", err);
        }
      };
      loadGame();
    }
  }, [card?.gameType]);

  if (!GameComponent) return <div>Loading {card?.gameType}...</div>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">{card.deck.name} - {card.gameType}</h1>
      <GameComponent />
    </div>
  );
}
