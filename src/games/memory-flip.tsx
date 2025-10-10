"use client";
import { useState } from "react";
import { shuffleArray } from "@/lib/utils";

export default function MemoryFlip() {
  const base = ["🍎", "🍌", "🍎", "🍌"];
  const [cards, setCards] = useState(shuffleArray(base).map((val, i) => ({
    id: i,
    val,
    flipped: false,
  })));
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);

  const flip = (id: number) => {
    if (flipped.length === 2) return;
    setCards(cards.map(c => c.id === id ? { ...c, flipped: true } : c));
    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [a, b] = newFlipped.map(i => cards[i]);
      if (a.val === b.val) setMatched([...matched, a.val]);
      setTimeout(() => {
        setCards(cards.map(c =>
          matched.includes(c.val) || newFlipped.includes(c.id)
            ? { ...c, flipped: true }
            : { ...c, flipped: false }
        ));
        setFlipped([]);
      }, 800);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Memory Flip 🧠</h1>
        <div className="grid grid-cols-4 gap-3">
          {cards.map(c => (
            <button
              key={c.id}
              onClick={() => flip(c.id)}
              className="aspect-square border rounded text-2xl flex items-center justify-center"
            >
              {c.flipped ? c.val : "❓"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
