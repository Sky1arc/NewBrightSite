"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Why should you drink water every day?",
    options: [
      { text: "It keeps you healthy", correct: true },
      { text: "It makes you sleepy", correct: false },
      { text: "It’s only for adults", correct: false },
      { text: "It’s boring", correct: false },
    ],
  },
  {
    question: "Which drink is the healthiest?",
    options: [
      { text: "Water", correct: true },
      { text: "Soda", correct: false },
      { text: "Juice with sugar", correct: false },
      { text: "Energy drink", correct: false },
    ],
  },
]

export default function HydrateDaily() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-cyan-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
