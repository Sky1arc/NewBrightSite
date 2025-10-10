"use client";
import { useState } from "react";

export default function BalanceMatch() {
  const [left, setLeft] = useState(50);
  const [right, setRight] = useState(50);
  const balanced = Math.abs(left - right) < 10;

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Balance Match ⚖️</h1>
        <p className="text-gray-600 mb-4">Adjust sliders to balance both sides!</p>
        <div className="flex justify-around mb-4">
          <input type="range" min={0} max={100} value={left} onChange={e => setLeft(Number(e.target.value))} />
          <input type="range" min={0} max={100} value={right} onChange={e => setRight(Number(e.target.value))} />
        </div>
        <p>Left: {left} | Right: {right}</p>
        {balanced && <p className="text-green-600 mt-3 font-semibold">✅ Balanced!</p>}
      </div>
    </div>
  );
}
