"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Being thankful helps you feel…",
    options: [
      { text: "Happier", correct: true },
      { text: "Angrier", correct: false },
      { text: "Sleepy", correct: false },
      { text: "Bored", correct: false },
    ],
  },
  {
    question: "You can show gratitude by…",
    options: [
      { text: "Saying thank you", correct: true },
      { text: "Ignoring others", correct: false },
      { text: "Complaining", correct: false },
      { text: "Being rude", correct: false },
    ],
  },
]

export default function GratitudeList() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-pink-100">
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
