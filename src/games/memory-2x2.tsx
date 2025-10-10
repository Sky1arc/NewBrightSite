"use client";
import { useState } from "react";
import { words } from "@/lib/data";
import { shuffleArray } from "@/lib/utils";

type C = { id: number; word: string; flipped: boolean; matched: boolean };

export default function Memory2x2() {
  const [cards, setCards] = useState<C[]>(() => {
    const sel = shuffleArray(words).slice(0,2);
    const pair = shuffleArray([...sel, ...sel]);
    return pair.map((w, i) => ({ id:i, word:w, flipped:false, matched:false }));
  });
  const [flipped, setFlipped] = useState<number[]>([]);

  const flip = (i: number) => {
    if (cards[i].flipped || cards[i].matched || flipped.length===2) return;
    const next = cards.map(c => c.id===i? {...c, flipped:true}:c);
    setCards(next);
    const nf = [...flipped, i];
    setFlipped(nf);
    if (nf.length===2) {
      setTimeout(() => {
        setCards(prev => {
          const [a,b]=nf;
          if (prev[a].word===prev[b].word) {
            return prev.map(p=> (p.id===a||p.id===b)? {...p, matched:true}:p );
          }
          return prev.map(p=> (p.id===a||p.id===b)? {...p, flipped:false}:p );
        });
        setFlipped([]);
      }, 700);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Memory 2x2</h1>
        <div className="grid grid-cols-2 gap-3">
          {cards.map(c=>(
            <button key={c.id} onClick={()=>flip(c.id)} disabled={c.matched} className="h-20 border rounded bg-white">
              <div className="flex items-center justify-center h-full text-lg">
                {c.flipped || c.matched ? c.word : "?"}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
