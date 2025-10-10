"use client";
import { useEffect, useState } from "react";

export default function ReactionSpeed() {
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("Wait for green...");
  const [startTime, setStartTime] = useState<number | null>(null);
  const [reaction, setReaction] = useState<number | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setReady(true);
      setMessage("Click now!");
      setStartTime(performance.now());
    }, Math.random() * 3000 + 2000);
    return () => clearTimeout(timer);
  }, []);

  const click = () => {
    if (!ready) {
      setMessage("Too early! ❌");
    } else if (startTime) {
      const t = performance.now() - startTime;
      setReaction(t);
      setMessage(`Your reaction: ${Math.round(t)} ms`);
      setReady(false);
    }
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Reaction Speed ⚡</h1>
        <button
          onClick={click}
          className={`w-64 h-64 rounded ${
            ready ? "bg-green-500" : "bg-red-500"
          } text-white text-2xl font-semibold`}
        >
          {message}
        </button>
        {reaction && <p className="mt-4 text-lg">Time: {Math.round(reaction)} ms</p>}
      </div>
    </div>
  );
}
