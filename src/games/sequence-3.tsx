"use client";
import { useState } from "react";
import { numbers } from "@/lib/data";
import { shuffleArray } from "@/lib/utils";

export default function Sequence3() {
  const seq = shuffleArray(numbers).slice(0,3).sort((a,b)=>a-b);
  const [input, setInput] = useState<number[]>([]);
  const pick = (n:number)=> setInput(prev=> [...prev, n]);

  const correct = input.length===3 && input.every((v,i)=> v===seq[i]);

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Sequence — 3 steps</h1>
        <p className="text-sm text-gray-600 mb-4">Tap numbers in order</p>
        <div className="flex gap-2 mb-4">{shuffleArray(seq).map(n=> <button key={n} onClick={()=>pick(n)} className="px-3 py-2 border rounded bg-white">{n}</button>)}</div>
        <div className="flex gap-2">{input.map((v,i)=> <span key={i} className="px-3 py-2 border bg-gray-100">{v}</span>)}</div>
        {correct && <div className="mt-4 text-green-600 font-semibold">✅ Correct!</div>}
      </div>
    </div>
  );
}
