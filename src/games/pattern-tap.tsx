"use client";
import { useState } from "react";
import { shuffleArray } from "@/lib/utils";

export default function PatternTap() {
  const [pattern] = useState(shuffleArray(["🔴", "🟡", "🔵", "🟢"]).slice(0, 3));
  const [input, setInput] = useState<string[]>([]);
  const [msg, setMsg] = useState("");

  const tap = (icon: string) => {
    const next = [...input, icon];
    setInput(next);
    if (next.length === pattern.length) {
      setMsg(
        next.every((v, i) => v === pattern[i]) ? "✅ Correct!" : "❌ Try again"
      );
      setInput([]);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Pattern Tap 🎯</h1>
        <p className="text-gray-600 mb-3">Follow the pattern: {pattern.join(" ")}</p>
        <div className="grid grid-cols-4 gap-3">
          {["🔴", "🟡", "🔵", "🟢"].map((icon) => (
            <button
              key={icon}
              onClick={() => tap(icon)}
              className="p-6 text-2xl border rounded bg-white"
            >
              {icon}
            </button>
          ))}
        </div>
        <p className="mt-3">{msg}</p>
      </div>
    </div>
  );
}
