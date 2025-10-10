"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What should you do first when getting dressed?",
    options: [
      { text: "Pick clean clothes", correct: true },
      { text: "Wear pajamas again", correct: false },
      { text: "Skip clothes", correct: false },
      { text: "Go outside", correct: false },
    ],
  },
  {
    question: "You should wear a jacket when…",
    options: [
      { text: "It’s cold outside", correct: true },
      { text: "It’s very hot", correct: false },
      { text: "You’re swimming", correct: false },
      { text: "You’re in bed", correct: false },
    ],
  },
]

export default function DressYourself() {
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
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
