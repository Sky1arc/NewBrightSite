"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When you think about your day, what can you ask?",
    options: [
      { text: "What went well?", correct: true },
      { text: "Who should I blame?", correct: false },
      { text: "Why did I fail?", correct: false },
      { text: "Nothing, ignore it", correct: false },
    ],
  },
  {
    question: "Reflecting helps you…",
    options: [
      { text: "Learn and grow", correct: true },
      { text: "Forget everything", correct: false },
      { text: "Stay upset", correct: false },
      { text: "Avoid learning", correct: false },
    ],
  },
]

export default function ReflectionTime() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-gray-100">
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
