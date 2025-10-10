"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "How do you greet a friend you see at school?",
    options: [
      { text: "Hi! How are you?", correct: true },
      { text: "Ignore them", correct: false },
      { text: "Push them", correct: false },
      { text: "Say nothing", correct: false },
    ],
  },
  {
    question: "What do you say when you meet a teacher?",
    options: [
      { text: "Good morning!", correct: true },
      { text: "Bye", correct: false },
      { text: "Move", correct: false },
      { text: "Who are you?", correct: false },
    ],
  },
]

export default function GreetingPractice() {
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
