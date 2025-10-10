"use client";
import { useState, useEffect } from "react";

export default function DualInput() {
  const [target, setTarget] = useState(Math.random() > 0.5 ? "A" : "L");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if (e.key.toUpperCase() === target) {
        setMsg("✅ Correct!");
        setTimeout(() => {
          setTarget(Math.random() > 0.5 ? "A" : "L");
          setMsg("");
        }, 800);
      } else setMsg("❌ Wrong key");
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [target]);

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Dual Input ⌨️</h1>
        <p className="mb-3">Press the key: <b>{target}</b></p>
        <p className="mt-3">{msg}</p>
      </div>
    </div>
  );
}
