"use client";
import { useState } from "react";
import { shuffleArray } from "@/lib/utils";

export default function TextureGuess() {
  const textures = [
    { label: "Smooth 🧊", desc: "ice" },
    { label: "Rough 🪵", desc: "wood" },
    { label: "Soft ☁️", desc: "cotton" },
  ];
  const [target] = useState(() => shuffleArray(textures)[0]);
  const [msg, setMsg] = useState("");

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Texture Guess 👋</h1>
        <p className="mb-4">Which feels like {target.desc}?</p>
        <div className="flex justify-center gap-3">
          {textures.map((t) => (
            <button
              key={t.label}
              onClick={() => setMsg(t.label === target.label ? "✅ Correct!" : "❌ Nope")}
              className="px-4 py-2 bg-gray-200 rounded shadow"
            >
              {t.label}
            </button>
          ))}
        </div>
        {msg && <p className="mt-3 font-semibold">{msg}</p>}
      </div>
    </div>
  );
}
