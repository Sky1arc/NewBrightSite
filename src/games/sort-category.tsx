"use client";
import { useState } from "react";
import { animals, fruits } from "@/lib/data";
import { shuffleArray } from "@/lib/utils";

export default function SortCategory() {
  const pool = shuffleArray([...animals, ...fruits]).slice(0,4);
  const [items, setItems] = useState<string[]>(pool);
  const [score, setScore] = useState(0);

  const handle = (item:string, cat:"animal"|"fruit")=>{
    const ok = (animals.includes(item) && cat==="animal") || (fruits.includes(item) && cat==="fruit");
    if(ok){
      setScore(s=>s+1);
      setItems(items.filter(i=>i!==item));
    }
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Sort Category</h1>
        <p className="text-sm text-gray-600 mb-4">Tap item then choose category</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {items.map((it, idx)=>(
            <div key={idx} className="p-3 border rounded bg-white">
              <div className="font-medium">{it}</div>
              <div className="flex gap-2 mt-3">
                <button onClick={()=>handle(it,"animal")} className="px-2 py-1 bg-blue-600 text-white rounded">Animal</button>
                <button onClick={()=>handle(it,"fruit")} className="px-2 py-1 bg-green-600 text-white rounded">Fruit</button>
              </div>
            </div>
          ))}
        </div>
        <div>Correct: {score}</div>
      </div>
    </div>
  );
}
