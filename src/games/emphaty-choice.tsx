"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Your friend is sad because their toy broke. What can you do?",
    options: [
      { text: "Say 'I’m sorry, want to play with mine?'", correct: true },
      { text: "Laugh", correct: false },
      { text: "Walk away", correct: false },
      { text: "Ignore them", correct: false },
    ],
  },
  {
    question: "Someone trips and falls. What do you do?",
    options: [
      { text: "Help them up", correct: true },
      { text: "Laugh loudly", correct: false },
      { text: "Pretend not to see", correct: false },
      { text: "Walk past them", correct: false },
    ],
  },
]

export default function EmpathyChoice() {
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
