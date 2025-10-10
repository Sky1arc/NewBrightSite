"use client";
import { useEffect, useState } from "react";

export default function TimedCoordination() {
  const [target, setTarget] = useState(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTarget(Math.floor(Math.random() * 4)), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClick = (i: number) => {
    if (i === target) setScore(score + 1);
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Timed Coordination ⏱️</h1>
        <div className="grid grid-cols-2 gap-3">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => handleClick(i)}
              className={`h-24 rounded ${
                i === target ? "bg-green-500" : "bg-gray-300"
              } transition-all duration-200`}
            />
          ))}
        </div>
        <p className="mt-3">Score: {score}</p>
      </div>
    </div>
  );
}
