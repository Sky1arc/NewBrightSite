"use client";
import { useState, useEffect } from "react";
import { randInt } from "@/lib/utils";

export default function FocusShift() {
  const [target, setTarget] = useState(randInt(1, 9));
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTarget(randInt(1, 9)), 1200);
    return () => clearInterval(interval);
  }, []);

  const click = (n: number) => {
    if (n === target) setScore(score + 1);
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Focus Shift 👀</h1>
        <p className="text-gray-600 mb-3">Tap the highlighted number!</p>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button
              key={n}
              onClick={() => click(n)}
              className={`h-16 text-lg font-semibold rounded ${
                n === target ? "bg-yellow-400" : "bg-gray-200"
              }`}
            >
              {n}
            </button>
          ))}
        </div>
        <p className="mt-4">Score: {score}</p>
      </div>
    </div>
  );
}
