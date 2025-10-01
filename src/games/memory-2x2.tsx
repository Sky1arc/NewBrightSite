"use client";

import { useState, useEffect } from "react";
import { words } from "@/lib/data";
import { shuffleArray, pickRandom } from "@/lib/random";

export default function Memory2x2() {
  // pick 2 random words, duplicate them, shuffle
  const [cards, setCards] = useState<{ word: string; flipped: boolean; id: number }[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  useEffect(() => {
    const chosen = pickRandom(words, 2);
    const deck = shuffleArray([...chosen, ...chosen]).map((word, i) => ({
      word,
      flipped: false,
      id: i,
    }));
    setCards(deck);
  }, []);

  const handleFlip = (idx: number) => {
    if (cards[idx].flipped || flippedIndices.length === 2) return;

    const newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const [a, b] = newFlipped;
      if (cards[a].word !== cards[b].word) {
        setTimeout(() => {
          newCards[a].flipped = false;
          newCards[b].flipped = false;
          setCards([...newCards]);
        }, 800);
      }
      setTimeout(() => setFlippedIndices([]), 800);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto">
      {cards.map((card, idx) => (
        <button
          key={card.id}
          className="h-20 w-20 border flex items-center justify-center text-lg bg-gray-200"
          onClick={() => handleFlip(idx)}
        >
          {card.flipped ? card.word : "?"}
        </button>
      ))}
    </div>
  );
}
