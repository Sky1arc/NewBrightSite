"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What should you do before sleeping?",
    options: [
      { text: "Brush teeth", correct: true },
      { text: "Watch TV all night", correct: false },
      { text: "Eat candy", correct: false },
      { text: "Run around", correct: false },
    ],
  },
  {
    question: "Why is sleep important?",
    options: [
      { text: "It helps you rest and grow", correct: true },
      { text: "It makes you tired", correct: false },
      { text: "It wastes time", correct: false },
      { text: "It’s not needed", correct: false },
    ],
  },
]

export default function SleepRoutine() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-blue-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
