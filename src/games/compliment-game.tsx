"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Which is a nice compliment?",
    options: [
      { text: "You did a great job!", correct: true },
      { text: "That was terrible", correct: false },
      { text: "You’re bad at that", correct: false },
      { text: "I don’t care", correct: false },
    ],
  },
  {
    question: "When someone compliments you, what should you say?",
    options: [
      { text: "Thank you!", correct: true },
      { text: "Whatever", correct: false },
      { text: "No, I didn’t", correct: false },
      { text: "Ignore them", correct: false },
    ],
  },
]

export default function ComplimentGame() {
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
      <p className="mt-4 text-sm text-gray-500">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
