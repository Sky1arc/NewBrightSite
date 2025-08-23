// pages/decks/[deckId].tsx
import { GetServerSideProps } from "next";
import { PrismaClient, Deck, Card } from "@prisma/client";

const prisma = new PrismaClient();

type DeckPageProps = {
  deck: Deck & { cards: Card[] } | null;
};

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const deckId = params?.deckId as string;

  const deck = await prisma.deck.findUnique({
    where: { id: deckId },
    include: { cards: true },
  });

  if (!deck) return { notFound: true };

  return { props: { deck: JSON.parse(JSON.stringify(deck)) } };
};

export default function DeckPage({ deck }: DeckPageProps) {
  if (!deck) return <p>Deck not found.</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>{deck.name}</h1>
      <ul>
        {deck.cards.map((card) => (
          <li key={card.id}>
            {card.title} — <a href={`/games/${card.id}`}>Play</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
