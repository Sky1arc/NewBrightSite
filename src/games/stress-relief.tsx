"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What’s a healthy way to reduce stress?",
    options: [
      { text: "Listen to calm music", correct: true },
      { text: "Shout at people", correct: false },
      { text: "Play roughly", correct: false },
      { text: "Eat too much junk food", correct: false },
    ],
  },
  {
    question: "When overwhelmed, you can…",
    options: [
      { text: "Take slow breaths", correct: true },
      { text: "Keep overthinking", correct: false },
      { text: "Stay upset", correct: false },
      { text: "Yell", correct: false },
    ],
  },
]

export default function StressRelief() {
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
