"use client";
import { useState } from "react";
import { shuffleArray } from "@/lib/utils";

export default function SequenceTaps() {
  const [sequence] = useState(() => shuffleArray([1, 2, 3, 4]).slice(0, 3));
  const [input, setInput] = useState<number[]>([]);
  const [msg, setMsg] = useState("");

  const tap = (n: number) => {
    const next = [...input, n];
    setInput(next);
    if (next.length === sequence.length) {
      const correct = next.every((v, i) => v === sequence[i]);
      setMsg(correct ? "✅ Correct!" : "❌ Try again");
      setInput([]);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Sequence Taps 🔢</h1>
        <p className="text-gray-600 mb-3">Follow the order: {sequence.join(", ")}</p>
        <div className="grid grid-cols-2 gap-3">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => tap(n)}
              className="p-6 border rounded text-xl bg-white"
            >
              {n}
            </button>
          ))}
        </div>
        <p className="mt-3">{msg}</p>
      </div>
    </div>
  );
}
