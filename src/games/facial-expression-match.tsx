"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Which face shows happiness?",
    options: [
      { text: "😊", correct: true },
      { text: "😢", correct: false },
      { text: "😡", correct: false },
      { text: "😱", correct: false },
    ],
  },
  {
    question: "Which face shows sadness?",
    options: [
      { text: "😢", correct: true },
      { text: "😃", correct: false },
      { text: "😡", correct: false },
      { text: "😆", correct: false },
    ],
  },
]

export default function FacialExpressionMatch() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return <div>Loading...</div>

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-4">
        {current.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => answer(opt)}
            className="text-4xl border rounded p-4 hover:bg-blue-100"
          >
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-500">
        {currentIndex + 1} / {total} | Score: {score}
      </p>
    </div>
  )
}
