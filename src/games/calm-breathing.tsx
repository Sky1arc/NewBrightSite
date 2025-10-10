"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When you feel angry, what can help you calm down?",
    options: [
      { text: "Take deep breaths", correct: true },
      { text: "Yell loudly", correct: false },
      { text: "Throw things", correct: false },
      { text: "Run away", correct: false },
    ],
  },
  {
    question: "Deep breathing helps you feel…",
    options: [
      { text: "Relaxed", correct: true },
      { text: "More angry", correct: false },
      { text: "Sleepy", correct: false },
      { text: "Confused", correct: false },
    ],
  },
]

export default function CalmBreathing() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-green-100">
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
