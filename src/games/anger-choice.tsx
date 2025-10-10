"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "You lose a game. What’s a good choice?",
    options: [
      { text: "Take a break and calm down", correct: true },
      { text: "Shout at your friend", correct: false },
      { text: "Throw the controller", correct: false },
      { text: "Cry loudly", correct: false },
    ],
  },
  {
    question: "When angry, you should…",
    options: [
      { text: "Use your words calmly", correct: true },
      { text: "Hit something", correct: false },
      { text: "Blame others", correct: false },
      { text: "Keep it inside", correct: false },
    ],
  },
]

export default function AngerChoice() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-red-100">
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
