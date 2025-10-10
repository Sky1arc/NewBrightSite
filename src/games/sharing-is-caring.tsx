"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "You and your friend both want the same toy. What should you do?",
    options: [
      { text: "Take turns", correct: true },
      { text: "Grab it", correct: false },
      { text: "Hide it", correct: false },
      { text: "Get mad", correct: false },
    ],
  },
  {
    question: "If you have two snacks and your friend has none, what can you do?",
    options: [
      { text: "Share one", correct: true },
      { text: "Eat both", correct: false },
      { text: "Ignore them", correct: false },
      { text: "Laugh", correct: false },
    ],
  },
]

export default function SharingIsCaring() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-yellow-100">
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
