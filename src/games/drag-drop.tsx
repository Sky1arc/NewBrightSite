"use client";
import { useState } from "react";
import { colors } from "@/lib/data";
import { pickRandom } from "@/lib/utils";

export default function DragDrop() {
  const [targets] = useState(pickRandom(colors, 3));
  const [dragged, setDragged] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);

  const onDragStart = (color: string) => setDragged(color);
  const onDrop = (color: string) => {
    if (dragged === color && !matched.includes(color)) {
      setMatched([...matched, color]);
    }
    setDragged(null);
  };

  return (
    <div className="game-container">
      <div className="game-board">
        <h1 className="text-2xl font-bold mb-3">Drag & Drop</h1>
        <p className="text-gray-600 mb-4">Match colors by dragging!</p>

        <div className="flex justify-around mb-6">
          {targets.map((c) => (
            <div
              key={c}
              className="w-16 h-16 rounded shadow"
              style={{ backgroundColor: c }}
              draggable
              onDragStart={() => onDragStart(c)}
            />
          ))}
        </div>

        <div className="flex justify-around">
          {targets.map((c) => (
            <div
              key={c}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(c)}
              className={`w-16 h-16 border-2 border-dashed flex items-center justify-center rounded ${
                matched.includes(c) ? "bg-green-200" : ""
              }`}
            >
              🎯
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
