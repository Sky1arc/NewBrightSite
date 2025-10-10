"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "You are very upset. What can you do first?",
    options: [
      { text: "Go to the calm corner", correct: true },
      { text: "Start yelling", correct: false },
      { text: "Run away", correct: false },
      { text: "Throw things", correct: false },
    ],
  },
  {
    question: "In the calm corner, you can…",
    options: [
      { text: "Read quietly", correct: true },
      { text: "Argue with others", correct: false },
      { text: "Stomp loudly", correct: false },
      { text: "Break toys", correct: false },
    ],
  },
]

export default function CalmCorner() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-teal-100">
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
