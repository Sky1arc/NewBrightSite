"use client";
import { useState } from "react";
import { shuffleArray } from "@/lib/utils";

export default function SensorySequence() {
  const steps = shuffleArray(["👂 Hear", "👀 Look", "🖐 Touch", "👃 Smell"]).slice(0, 3);
  const [done, setDone] = useState(false);

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Sensory Sequence 🧩</h1>
        <p className="mb-3 text-gray-600">Order the senses in sequence:</p>
        <ol className="list-decimal list-inside text-lg">
          {steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
        <button
          onClick={() => setDone(true)}
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded"
        >
          Done
        </button>
        {done && <p className="mt-3 text-green-600 font-semibold">✅ Great job!</p>}
      </div>
    </div>
  );
}
