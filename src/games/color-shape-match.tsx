"use client";
import { useState } from "react";
import { shapes, colors as colorNames } from "@/lib/data";
import { shuffleArray, pickRandom, randomColor } from "@/lib/utils";

function ShapeSVG({ shape, color }: { shape: string; color: string }) {
  const sz = 64;
  if (shape === "circle") {
    return <svg width={sz} height={sz}><circle cx={sz/2} cy={sz/2} r={sz/2-4} fill={color} /></svg>;
  }
  if (shape === "square") {
    return <svg width={sz} height={sz}><rect x="4" y="4" width={sz-8} height={sz-8} rx="8" fill={color} /></svg>;
  }
  if (shape === "triangle") {
    return <svg width={sz} height={sz}><polygon points={`${sz/2},4 ${sz-4},${sz-4} 4,${sz-4}`} fill={color} /></svg>;
  }
  if (shape === "star") {
    return <svg width={sz} height={sz}><polygon points="32,6 38,26 60,26 42,38 48,58 32,46 16,58 22,38 4,26 26,26" fill={color} /></svg>;
  }
  return <svg width={sz} height={sz}><rect x="4" y="4" width={sz-8} height={sz-8} fill={color} /></svg>;
}

export default function ColorShapeMatch() {
  const opts = shuffleArray(
    Array.from({ length: 4 }, () => {
      const sh = pickRandom(shapes,1)[0];
      return { shape: sh, color: randomColor() };
    })
  );
  const [target] = useState(pickRandom(opts,1)[0]);
  const [msg, setMsg] = useState<string | null>(null);

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Color & Shape Match</h1>
        <p className="text-sm text-gray-600 mb-4">Find the {target.color} {target.shape}</p>
        <div className="grid grid-cols-2 gap-4">
          {opts.map((o, i) => (
            <button
              key={i}
              onClick={() => setMsg(o.shape === target.shape && o.color === target.color ? "✅ Correct!" : "❌ Try again")}
              className="p-4 border rounded bg-white"
            >
              <div className="flex items-center justify-center">
                <ShapeSVG shape={o.shape} color={o.color} />
              </div>
            </button>
          ))}
        </div>
        {msg && <p className="mt-4">{msg}</p>}
      </div>
    </div>
  );
}
