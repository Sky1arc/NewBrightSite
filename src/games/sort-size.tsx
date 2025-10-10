"use client";
import { useState } from "react";
import { numbers } from "@/lib/data";
import { shuffleArray } from "@/lib/utils";

export default function SortSize() {
  const [items, setItems] = useState<number[]>(()=> shuffleArray(numbers).slice(0,4));
  const [picked, setPicked] = useState<number[]>([]);
  const select = (n:number)=> {
    setPicked(p=>[...p,n]);
    setItems(items.filter(x=>x!==n));
  };
  const isCorrect = picked.length===4 && picked.every((v,i,arr)=> i===0 || arr[i-1] <= v);

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Sort by Size</h1>
        <p className="text-sm text-gray-600 mb-4">Tap numbers from smallest to largest</p>
        <div className="flex gap-3 mb-4">
          {items.map(n=>(
            <button key={n} onClick={()=>select(n)} className="px-4 py-2 border rounded bg-white">{n}</button>
          ))}
        </div>
        <div className="flex gap-2 mb-3">
          {picked.map((p,i)=>(<span key={i} className="px-3 py-2 border bg-gray-100">{p}</span>))}
        </div>
        {isCorrect && <div className="text-green-600 font-semibold">✅ Correct order!</div>}
      </div>
    </div>
  );
}
