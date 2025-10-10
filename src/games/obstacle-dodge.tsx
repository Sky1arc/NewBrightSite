"use client";
import { useEffect, useState } from "react";
import { randInt } from "@/lib/utils";

export default function ObstacleDodge() {
  const [pos, setPos] = useState(1);
  const [obs, setObs] = useState(randInt(0, 2));
  const [score, setScore] = useState(0);
  const [alive, setAlive] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = randInt(0, 2);
      if (next === pos) {
        setAlive(false);
      } else {
        setScore((s) => s + 1);
      }
      setObs(next);
    }, 1000);
    return () => clearInterval(interval);
  }, [pos]);

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Obstacle Dodge 🏃‍♂️</h1>
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-20 rounded flex items-center justify-center text-2xl ${
                i === obs ? "bg-red-400" : i === pos ? "bg-green-400" : "bg-gray-200"
              }`}
              onClick={() => setPos(i)}
            >
              {i === pos ? "🙂" : i === obs ? "🚧" : ""}
            </div>
          ))}
        </div>
        <p>Score: {score}</p>
        {!alive && <p className="mt-2 text-red-600 font-semibold">💀 Game Over!</p>}
      </div>
    </div>
  );
}
