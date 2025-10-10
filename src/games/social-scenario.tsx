"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "Your friend drops their pencil. What should you do?",
    options: [
      { text: "Pick it up and give it back", correct: true },
      { text: "Laugh", correct: false },
      { text: "Ignore it", correct: false },
      { text: "Walk away", correct: false },
    ],
  },
  {
    question: "Someone new joins your group. What can you say?",
    options: [
      { text: "Hi, want to join us?", correct: true },
      { text: "Go away", correct: false },
      { text: "Stay quiet", correct: false },
      { text: "Ignore them", correct: false },
    ],
  },
]

export default function SocialScenarios() {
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
