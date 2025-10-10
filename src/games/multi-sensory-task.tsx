"use client";
import { useState } from "react";
import { randomColor } from "@/lib/utils";

export default function MultiSensoryTask() {
  const [color] = useState(randomColor());
  const [word] = useState(["Red", "Blue", "Green", "Yellow"][Math.floor(Math.random() * 4)]);
  const [msg, setMsg] = useState("");

  const handleClick = (text: string) => {
    setMsg(text === word ? "✅ Matched!" : "❌ Wrong!");
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Multi-Sensory Task 🧠</h1>
        <p className="mb-3 text-gray-600">Match the word with the correct color!</p>
        <div className="text-4xl mb-6" style={{ color }}>
          {word}
        </div>
        <div className="flex justify-center gap-3">
          {["Red", "Blue", "Green", "Yellow"].map((w) => (
            <button
              key={w}
              onClick={() => handleClick(w)}
              className="px-4 py-2 rounded bg-gray-200"
            >
              {w}
            </button>
          ))}
        </div>
        {msg && <p className="mt-4 font-semibold">{msg}</p>}
      </div>
    </div>
  );
}
