import { useState, useEffect } from "react"

export interface QuizOption {
  text: string
  correct: boolean
}

export interface QuizQuestion {
  question: string
  options: QuizOption[]
}

export function useQuizGame(questions: QuizQuestion[]) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [shuffled, setShuffled] = useState<QuizQuestion[]>([])

  useEffect(() => {
    // Shuffle questions
    const shuffledQs = [...questions].sort(() => Math.random() - 0.5)
    shuffledQs.forEach(q => q.options.sort(() => Math.random() - 0.5))
    setShuffled(shuffledQs)
  }, [questions])

  const current = shuffled[currentIndex]

  const answer = (option: QuizOption) => {
    if (option.correct) setScore(prev => prev + 1)
    if (currentIndex + 1 < shuffled.length) setCurrentIndex(i => i + 1)
  }

  const reset = () => {
    setScore(0)
    setCurrentIndex(0)
    setShuffled(questions.sort(() => Math.random() - 0.5))
  }

  return { current, currentIndex, score, total: shuffled.length, answer, reset }
}
