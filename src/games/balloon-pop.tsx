"use client";
import { useState } from "react";
import { randomColor } from "@/lib/utils";

export default function BalloonPop() {
  const [balloons, setBalloons] = useState(
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      color: randomColor(),
      popped: false,
    }))
  );
  const [score, setScore] = useState(0);

  const pop = (id: number) => {
    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, popped: true } : b))
    );
    setScore(score + 1);
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Balloon Pop 🎈</h1>
        <p className="text-gray-600 mb-4">Pop all the balloons!</p>
        <div className="grid grid-cols-4 gap-3">
          {balloons.map((b) => (
            <button
              key={b.id}
              onClick={() => pop(b.id)}
              disabled={b.popped}
              className="aspect-square rounded-full transition-all duration-150"
              style={{
                backgroundColor: b.popped ? "transparent" : b.color,
                border: "2px solid #ccc",
              }}
            >
              {b.popped ? "💥" : ""}
            </button>
          ))}
        </div>
        <p className="mt-4">Popped: {score} / {balloons.length}</p>
      </div>
    </div>
  );
}
