"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When frustrated, what is step one?",
    options: [
      { text: "Stop and take a deep breath", correct: true },
      { text: "Yell at someone", correct: false },
      { text: "Quit immediately", correct: false },
      { text: "Break something", correct: false },
    ],
  },
  {
    question: "What can you do after calming down?",
    options: [
      { text: "Try again", correct: true },
      { text: "Give up forever", correct: false },
      { text: "Complain", correct: false },
      { text: "Do nothing", correct: false },
    ],
  },
]

export default function FrustrationSteps() {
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
