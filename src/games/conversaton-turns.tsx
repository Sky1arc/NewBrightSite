"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "When talking to a friend, what should you do?",
    options: [
      { text: "Take turns speaking", correct: true },
      { text: "Talk over them", correct: false },
      { text: "Ignore what they say", correct: false },
      { text: "Interrupt often", correct: false },
    ],
  },
  {
    question: "If your friend is still talking, you should?",
    options: [
      { text: "Wait until they finish", correct: true },
      { text: "Change the subject", correct: false },
      { text: "Walk away", correct: false },
      { text: "Start a new story", correct: false },
    ],
  },
]

export default function ConversationTurns() {
  const { current, currentIndex, score, total, answer } = useQuizGame(questions)
  if (!current) return null

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h2 className="text-xl mb-3">{current.question}</h2>
      <div className="grid grid-cols-2 gap-3">
        {current.options.map((opt, i) => (
          <button key={i} onClick={() => answer(opt)} className="border p-3 rounded hover:bg-purple-100">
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
