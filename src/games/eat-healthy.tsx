"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Which of these is a healthy food?",
    options: [
      { text: "Apple", correct: true },
      { text: "Candy", correct: false },
      { text: "Chips", correct: false },
      { text: "Soda", correct: false },
    ],
  },
  {
    question: "What helps you grow strong?",
    options: [
      { text: "Fruits and vegetables", correct: true },
      { text: "Junk food", correct: false },
      { text: "Only desserts", correct: false },
      { text: "Skipping meals", correct: false },
    ],
  },
]

export default function EatHealthy() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-green-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
