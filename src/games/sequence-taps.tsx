// src/games/sequence-taps.tsx
"use client"
import { useState, useEffect } from "react"

export default function SequenceTaps() {
  const colors = ["red", "blue", "green", "yellow"]
  const [sequence, setSequence] = useState<string[]>([])
  const [player, setPlayer] = useState<string[]>([])
  const [round, setRound] = useState(1)
  const [status, setStatus] = useState("Watch the sequence...")

  const newRound = () => {
    const newSeq = Array.from({ length: round }, () =>
      colors[Math.floor(Math.random() * colors.length)]
    )
    setSequence(newSeq)
    setPlayer([])
    setStatus("Watch carefully!")
  }

  useEffect(() => {
    newRound()
  }, [round])

  const tap = (color: string) => {
    const newPlayer = [...player, color]
    setPlayer(newPlayer)
    if (newPlayer.join() === sequence.join()) {
      setStatus("✅ Correct! Next round...")
      setTimeout(() => setRound(round + 1), 1000)
    } else if (!sequence.join().startsWith(newPlayer.join())) {
      setStatus("❌ Wrong! Restarting...")
      setRound(1)
    }
  }

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Sequence Memory</h2>
      <p className="mb-3">{status}</p>
      <div className="flex justify-center gap-3 mt-4 flex-wrap">
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => tap(c)}
            className={`w-20 h-20 rounded-md`}
            style={{ background: c }}
          />
        ))}
      </div>
      <p className="mt-4">Round: {round}</p>
    </div>
  )
}
