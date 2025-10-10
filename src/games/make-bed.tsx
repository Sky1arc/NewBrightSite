"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What’s the first thing you do when making your bed?",
    options: [
      { text: "Straighten the blanket", correct: true },
      { text: "Jump on it", correct: false },
      { text: "Go back to sleep", correct: false },
      { text: "Throw the pillows", correct: false },
    ],
  },
  {
    question: "Why should you make your bed?",
    options: [
      { text: "It keeps your room neat", correct: true },
      { text: "To mess it again", correct: false },
      { text: "So you can’t rest", correct: false },
      { text: "To hide things", correct: false },
    ],
  },
]

export default function MakeBed() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-orange-100">
            {opt.text}
          </button>
        ))}
      </div>
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
