"use client";
import { useEffect, useState } from "react";

export default function RhythmTap() {
  const [beat, setBeat] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setBeat((b) => !b), 800);
    return () => clearInterval(interval);
  }, []);

  const tap = () => setScore((s) => s + 1);

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Rhythm Tap 🥁</h1>
        <div
          className={`w-24 h-24 rounded-full mx-auto mb-4 ${
            beat ? "bg-blue-400" : "bg-gray-300"
          } transition-all duration-200`}
        />
        <button
          onClick={tap}
          className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Tap to the beat
        </button>
        <p className="mt-3">Score: {score}</p>
      </div>
    </div>
  );
}
