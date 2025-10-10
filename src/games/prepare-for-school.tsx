"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What should you pack before school?",
    options: [
      { text: "Bag, books, lunch", correct: true },
      { text: "Only toys", correct: false },
      { text: "Nothing", correct: false },
      { text: "TV remote", correct: false },
    ],
  },
  {
    question: "Why should you wake up early for school?",
    options: [
      { text: "To get ready on time", correct: true },
      { text: "To play games longer", correct: false },
      { text: "To skip breakfast", correct: false },
      { text: "To miss class", correct: false },
    ],
  },
]

export default function PrepareForSchool() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-indigo-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
