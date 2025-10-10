"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "If you feel nervous before a test, what can help?",
    options: [
      { text: "Talk to someone you trust", correct: true },
      { text: "Keep worrying silently", correct: false },
      { text: "Refuse to go", correct: false },
      { text: "Complain loudly", correct: false },
    ],
  },
  {
    question: "When sad, a healthy coping strategy is to…",
    options: [
      { text: "Draw or write your feelings", correct: true },
      { text: "Hide your emotions", correct: false },
      { text: "Be mean to others", correct: false },
      { text: "Throw things", correct: false },
    ],
  },
]

export default function CopingStrategies() {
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
      <p className="mt-4 text-gray-500 text-sm">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
