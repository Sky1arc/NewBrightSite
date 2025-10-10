"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "You just got a gift. How do you feel?",
    options: [
      { text: "Happy", correct: true },
      { text: "Angry", correct: false },
      { text: "Scared", correct: false },
      { text: "Sad", correct: false },
    ],
  },
  {
    question: "Your ice cream fell. How do you feel?",
    options: [
      { text: "Sad", correct: true },
      { text: "Excited", correct: false },
      { text: "Sleepy", correct: false },
      { text: "Proud", correct: false },
    ],
  },
]

export default function FeelingsIdentify() {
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
      <p className="mt-4 text-gray-500 text-sm">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
