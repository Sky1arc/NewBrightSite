"use client";
import { useState } from "react";
import { shapes } from "@/lib/data";
import { pickRandom, randomColor } from "@/lib/utils";

export default function TapShapes() {
  const [target] = useState(pickRandom(shapes, 1)[0]);
  const [color] = useState(randomColor());
  const [shapesList] = useState(() =>
    Array.from({ length: 9 }, () => ({
      shape: pickRandom(shapes, 1)[0],
      color: randomColor(),
    }))
  );
  const [score, setScore] = useState(0);

  const click = (s: string) => {
    if (s === target) setScore(score + 1);
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-2">Tap Shapes</h1>
        <p className="text-gray-600 mb-4">
          Tap all <b>{target}</b> shapes!
        </p>
        <div className="grid grid-cols-3 gap-3">
          {shapesList.map((item, i) => (
            <button
              key={i}
              onClick={() => click(item.shape)}
              className="aspect-square rounded border flex items-center justify-center"
              style={{ backgroundColor: item.color }}
            >
              {item.shape}
            </button>
          ))}
        </div>
        <p className="mt-4 font-semibold">Score: {score}</p>
      </div>
    </div>
  );
}
