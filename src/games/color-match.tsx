"use client";
import { useState } from "react";
import { randomColor, shuffleArray } from "@/lib/utils";

export default function ColorMatch() {
  const [colors] = useState(() =>
    shuffleArray([randomColor(), randomColor(), randomColor(), randomColor()])
  );
  const [target] = useState(colors[Math.floor(Math.random() * colors.length)]);
  const [selected, setSelected] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  const handleClick = (color: string) => {
    setSelected(color);
    setMsg(color === target ? "✅ Correct!" : "❌ Try again");
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Color Match 🎨</h1>
        <p className="text-gray-600 mb-4">Find the color: <b style={{ color: target }}>{target}</b></p>
        <div className="grid grid-cols-2 gap-4">
          {colors.map((c, i) => (
            <button
              key={i}
              onClick={() => handleClick(c)}
              className="aspect-square rounded shadow"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        {selected && <p className="mt-4 font-semibold">{msg}</p>}
      </div>
    </div>
  );
}
