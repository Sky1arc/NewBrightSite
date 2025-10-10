"use client";
import { useEffect, useState } from "react";

export default function LightFollow() {
  const [active, setActive] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setActive((a) => (a + 1) % 4),
      800
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Light Follow 💡</h1>
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => setScore(score + 1)}
              className={`h-24 rounded ${
                i === active ? "bg-yellow-400" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        <p className="mt-3">Score: {score}</p>
      </div>
    </div>
  );
}
