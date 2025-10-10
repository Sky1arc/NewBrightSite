"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When someone talks to you, what should you do first?",
    options: [
      { text: "Look at them", correct: true },
      { text: "Interrupt", correct: false },
      { text: "Walk away", correct: false },
      { text: "Ignore them", correct: false },
    ],
  },
  {
    question: "When you don’t understand, you should?",
    options: [
      { text: "Ask politely", correct: true },
      { text: "Stay silent", correct: false },
      { text: "Change topic", correct: false },
      { text: "Look annoyed", correct: false },
    ],
  },
]

export default function ListeningSkills() {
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
      <p className="mt-4 text-sm text-gray-500">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
