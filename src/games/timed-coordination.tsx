// src/games/timed-coordination.tsx
"use client"
import { useState, useEffect } from "react"

export default function TimedCoordination() {
  const [targetVisible, setTargetVisible] = useState(false)
  const [score, setScore] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [message, setMessage] = useState("Wait for the target...")
  const [cooldown, setCooldown] = useState(false)

  useEffect(() => {
    if (cooldown) return
    const timer = setTimeout(() => {
      setTargetVisible(true)
      const timeout = setTimeout(() => {
        if (targetVisible) {
          setMessage("⏱️ Missed!")
          setAttempts((a) => a + 1)
          setTargetVisible(false)
        }
      }, 1000)
      return () => clearTimeout(timeout)
    }, 1000 + Math.random() * 3000)

    return () => clearTimeout(timer)
  }, [attempts, cooldown])

  const handleClick = () => {
    if (!targetVisible) {
      setMessage("❌ Too early!")
      setAttempts((a) => a + 1)
      return
    }
    setScore((s) => s + 1)
    setAttempts((a) => a + 1)
    setMessage("✅ Great timing!")
    setTargetVisible(false)
    setCooldown(true)
    setTimeout(() => setCooldown(false), 800)
  }

  const reset = () => {
    setScore(0)
    setAttempts(0)
    setMessage("Wait for the target...")
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Timed Coordination</h2>
      <p className="mb-4">{message}</p>

      <div
        onClick={handleClick}
        className={`w-24 h-24 mx-auto rounded-full cursor-pointer transition-all duration-200 ${
          targetVisible ? "bg-green-500" : "bg-gray-400"
        }`}
      />

      <p className="mt-4 text-lg font-medium">Score: {score}</p>
      <p className="text-sm text-gray-500">Attempts: {attempts}</p>

      <button onClick={reset} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
        Restart
      </button>
    </div>
  )
}
