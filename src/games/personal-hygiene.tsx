"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "What should you do every morning?",
    options: [
      { text: "Brush teeth and wash face", correct: true },
      { text: "Skip washing", correct: false },
      { text: "Wear dirty clothes", correct: false },
      { text: "Eat candy", correct: false },
    ],
  },
  {
    question: "Why is hygiene important?",
    options: [
      { text: "Keeps you healthy and clean", correct: true },
      { text: "Makes you tired", correct: false },
      { text: "It’s unnecessary", correct: false },
      { text: "Only adults need it", correct: false },
    ],
  },
]

export default function PersonalHygiene() {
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
      <p className="mt-4 text-gray-500 text-sm">{currentIndex + 1}/{total} | Score: {score}</p>
    </div>
  )
}
