"use client";
import { useState } from "react";

export default function TracePath() {
  const [progress, setProgress] = useState(0);
  const [complete, setComplete] = useState(false);

  const handleMove = () => {
    if (progress < 100) {
      const next = progress + 10;
      setProgress(next);
      if (next >= 100) setComplete(true);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Trace Path 🖐️</h1>
        <p className="text-gray-600 mb-3">Move your mouse to trace!</p>
        <div
          className="w-full h-8 bg-gray-200 rounded"
          onMouseMove={handleMove}
        >
          <div
            className="h-8 bg-blue-500 rounded"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        {complete && <p className="mt-3 text-green-600 font-semibold">✅ Done!</p>}
      </div>
    </div>
  );
}
