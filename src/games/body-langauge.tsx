"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What does crossing arms usually mean?",
    options: [
      { text: "Defensive or closed-off", correct: true },
      { text: "Excited", correct: false },
      { text: "Happy", correct: false },
      { text: "Surprised", correct: false },
    ],
  },
  {
    question: "Smiling while talking shows?",
    options: [
      { text: "Friendliness", correct: true },
      { text: "Anger", correct: false },
      { text: "Disinterest", correct: false },
      { text: "Fear", correct: false },
    ],
  },
]

export default function BodyLanguage() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-4">
        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => answer(opt)}
            className="border rounded p-3 hover:bg-blue-100"
          >
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-500">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
