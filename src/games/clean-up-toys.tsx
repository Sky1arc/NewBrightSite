"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When should you clean up your toys?",
    options: [
      { text: "After playing", correct: true },
      { text: "Before playing", correct: false },
      { text: "Never", correct: false },
      { text: "When it rains", correct: false },
    ],
  },
  {
    question: "Where should you put your toys?",
    options: [
      { text: "In a box or shelf", correct: true },
      { text: "On the floor", correct: false },
      { text: "Under the bed", correct: false },
      { text: "In the sink", correct: false },
    ],
  },
]

export default function CleanUpToys() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-purple-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
