"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What’s the first step in brushing your teeth?",
    options: [
      { text: "Put toothpaste on your brush", correct: true },
      { text: "Eat candy", correct: false },
      { text: "Go to sleep", correct: false },
      { text: "Play outside", correct: false },
    ],
  },
  {
    question: "How long should you brush your teeth?",
    options: [
      { text: "2 minutes", correct: true },
      { text: "5 seconds", correct: false },
      { text: "1 hour", correct: false },
      { text: "Not at all", correct: false },
    ],
  },
]

export default function BrushTeeth() {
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
