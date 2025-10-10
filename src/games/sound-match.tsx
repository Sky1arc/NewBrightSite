"use client";
import { useState } from "react";

export default function SoundMatch() {
  const sounds = [
    { label: "Dog 🐶", src: "/sounds/dog.mp3" },
    { label: "Cat 🐱", src: "/sounds/cat.mp3" },
    { label: "Bird 🐦", src: "/sounds/bird.mp3" },
  ];
  const [target] = useState(sounds[Math.floor(Math.random() * sounds.length)]);
  const [msg, setMsg] = useState("");

  const playSound = (src: string) => {
    const audio = new Audio(src);
    audio.play();
  };

  const handleSelect = (s: any) => {
    setMsg(s.src === target.src ? "✅ Correct!" : "❌ Try again");
  };

  return (
    <div className="game-container">
      <div className="game-board text-center">
        <h1 className="text-2xl font-bold mb-3">Sound Match 🔊</h1>
        <button
          onClick={() => playSound(target.src)}
          className="px-4 py-2 bg-blue-600 text-white rounded mb-4"
        >
          ▶️ Play Sound
        </button>
        <div className="flex flex-wrap justify-center gap-3">
          {sounds.map((s) => (
            <button
              key={s.label}
              onClick={() => handleSelect(s)}
              className="px-3 py-2 rounded bg-gray-200"
            >
              {s.label}
            </button>
          ))}
        </div>
        {msg && <p className="mt-4 font-semibold">{msg}</p>}
      </div>
    </div>
  );
}
