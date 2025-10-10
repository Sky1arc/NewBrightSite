"use client"
import { useQuizGame } from "@/lib/useQuizGame"

const questions = [
  {
    question: "If someone drops their papers, what can you do?",
    options: [
      { text: "Help pick them up", correct: true },
      { text: "Step over them", correct: false },
      { text: "Laugh", correct: false },
      { text: "Ignore it", correct: false },
    ],
  },
  {
    question: "Your classmate can’t find their pen. What can you say?",
    options: [
      { text: "I can lend you mine", correct: true },
      { text: "Too bad", correct: false },
      { text: "It’s your problem", correct: false },
      { text: "Walk away", correct: false },
    ],
  },
]

export default function HelpingOthers() {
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
