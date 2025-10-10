"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When should you wash your hands?",
    options: [
      { text: "Before eating", correct: true },
      { text: "After playing outside", correct: true },
      { text: "Never", correct: false },
      { text: "Only on weekends", correct: false },
    ],
  },
  {
    question: "What should you use to wash your hands?",
    options: [
      { text: "Soap and water", correct: true },
      { text: "Only water", correct: false },
      { text: "Juice", correct: false },
      { text: "Sand", correct: false },
    ],
  },
]

export default function WashHands() {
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
