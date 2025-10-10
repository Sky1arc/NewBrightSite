"use client";
import { useState } from "react";
import { shuffleArray, pickRandom } from "@/lib/utils";
import { storySets } from "@/lib/data";

export default function StorySequence() {
  const story = useState(()=> pickRandom(storySets,1)[0])[0];
  const [cards, setCards] = useState(()=> shuffleArray(story).map((s,i)=> ({ id:i, text:s })));
  const [dragging, setDragging] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const onDragStart = (i:number)=> setDragging(i);
  const onDrop = (i:number)=>{
    if(dragging===null) return;
    const copy = [...cards];
    const [removed] = copy.splice(dragging,1);
    copy.splice(i,0,removed);
    setCards(copy);
    setDragging(null);
    // check
    const current = copy.map(c=>c.text);
    if(current.every((t,idx)=> t===story[idx])) setMsg("✅ Correct sequence!");
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Story Sequence</h1>
        <p className="text-sm text-gray-600 mb-4">Drag the cards to order the story</p>
        <ul className="space-y-2">
          {cards.map((c,i)=>(
            <li key={c.id}
              draggable
              onDragStart={()=>onDragStart(i)}
              onDragOver={e=> e.preventDefault()}
              onDrop={()=> onDrop(i)}
              className="p-3 border rounded bg-white cursor-move"
            >
              {c.text}
            </li>
          ))}
        </ul>
        {msg && <div className="mt-4 text-green-600 font-semibold">{msg}</div>}
      </div>
    </div>
  );
}
