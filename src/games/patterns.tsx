"use client";
import { useState } from "react";
import { shapes, colors } from "@/lib/data";
import { pickRandom } from "@/lib/utils";

type Step = { shape:string; color:string };

export default function Patterns() {
  const seq = useState(()=> Array.from({length:3}, ()=> ({ shape: pickRandom(shapes,1)[0], color: pickRandom(colors,1)[0] } )) )[0];
  const [input, setInput] = useState<Step[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const choose = (shape:string, color:string)=>{
    const next = [...input, {shape,color}];
    setInput(next);
    if(next.length===seq.length){
      const ok = seq.every((s,i)=> s.shape===next[i].shape && s.color===next[i].color);
      setMsg(ok? "✅ Correct!":"❌ Wrong");
    }
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Patterns</h1>
        <p className="text-sm text-gray-600 mb-4">Repeat the pattern</p>

        <div className="flex gap-2 mb-4">
          {seq.map((s,i)=>(<div key={i} className="p-3 border rounded" style={{background:s.color}}>{s.shape}</div>))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {shapes.flatMap(sh => colors.map(col=> ({sh, col}))).slice(0,12).map((o,i)=>(
            <button key={i} onClick={()=>choose(o.sh, o.col)} className="p-3 border rounded" style={{background:o.col}}>{o.sh}</button>
          ))}
        </div>

        {msg && <div className="mt-4">{msg}</div>}
      </div>
    </div>
  );
}
