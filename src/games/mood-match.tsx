"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Your friend smiled and waved at you. Their mood is…",
    options: [
      { text: "Happy", correct: true },
      { text: "Angry", correct: false },
      { text: "Tired", correct: false },
      { text: "Scared", correct: false },
    ],
  },
  {
    question: "Someone is crying softly. Their mood is…",
    options: [
      { text: "Sad", correct: true },
      { text: "Excited", correct: false },
      { text: "Calm", correct: false },
      { text: "Proud", correct: false },
    ],
  },
]

export default function MoodMatch() {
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
      <p className="mt-4 text-gray-500 text-sm">
        {currentIndex + 1}/{total} | Score: {score}
      </p>
    </div>
  )
}
