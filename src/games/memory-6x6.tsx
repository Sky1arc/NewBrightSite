"use client";
import { useState } from "react";
import { words } from "@/lib/data";
import { shuffleArray } from "@/lib/utils";

type C = { id:number; word:string; flipped:boolean; matched:boolean };

export default function Memory6x6() {
  const [cards, setCards] = useState<C[]>(()=>{
    const s = shuffleArray(words).slice(0,18);
    const pair = shuffleArray([...s, ...s]);
    return pair.map((w,i)=> ({ id:i, word:w, flipped:false, matched:false}));
  });
  const [flipped, setFlipped] = useState<number[]>([]);

  const flip = (i:number)=>{
    if(cards[i].flipped || cards[i].matched || flipped.length===2) return;
    setCards(prev=> prev.map(c=> c.id===i? {...c, flipped:true}:c));
    const nf=[...flipped, i]; setFlipped(nf);
    if(nf.length===2){
      setTimeout(()=> {
        setCards(prev=>{
          const [a,b]=nf;
          if(prev[a].word===prev[b].word){
            return prev.map(p=> (p.id===a||p.id===b)? {...p, matched:true}:p );
          }
          return prev.map(p=> (p.id===a||p.id===b)? {...p, flipped:false}:p );
        });
        setFlipped([]);
      },900);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Memory 6x6</h1>
        <div className="grid grid-cols-6 gap-2">
          {cards.map(c=>(
            <button key={c.id} onClick={()=>flip(c.id)} disabled={c.matched} className="h-12 border rounded bg-white">
              <div className="flex items-center justify-center h-full text-sm">{c.flipped||c.matched? c.word : "?"}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
