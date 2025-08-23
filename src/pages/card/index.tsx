// pages/card/index.tsx
import { PrismaClient, Deck, Card } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

type DeckWithCards = Deck & { cards: Card[] };

type CardPageProps = {
  decks: DeckWithCards[];
};

export async function getServerSideProps() {
  const decks = await prisma.deck.findMany({
    include: { cards: true },
    orderBy: { createdAt: "asc" },
  });

  return {
    props: {
      decks: JSON.parse(JSON.stringify(decks)) as DeckWithCards[],
    },
  };
}

export default function CardPage({ decks }: CardPageProps) {
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ marginBottom: "2rem" }}>All Cards</h1>

      {decks.length === 0 && <p>No decks or cards found.</p>}

      {decks.map((deck) => (
        <div
          key={deck.id}
          style={{
            marginBottom: "2rem",
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "1rem",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>{deck.name}</h2>
          {deck.cards.length === 0 ? (
            <p>No cards in this deck.</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {deck.cards.map((card) => (
                <li
                  key={card.id}
                  style={{
                    marginBottom: "0.5rem",
                    padding: "0.5rem 1rem",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "background 0.2s",
                  }}
                >
                  {/* Clickable link to the dynamic game page */}
                  <Link href={`/games/${card.id}`} passHref>
                    <a
                      style={{
                        textDecoration: "none",
                        color: "#333",
                        display: "block",
                      }}
                    >
                      {card.title} — ({card.gameType})
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
