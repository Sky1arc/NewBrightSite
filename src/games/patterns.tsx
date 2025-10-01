"use client"
import { useMemo, useState } from "react"
import { shapes, colors } from "@/lib/data"
import { pickOne, shuffleArray } from "@/lib/random"

type Step = { shape: string; color: string }

export default function Patterns() {
  // generate a random sequence of 3 steps on first render
  const sequence = useMemo<Step[]>(
    () =>
      Array.from({ length: 3 }, () => {
        const s = pickOne(shapes)    // s is { type, color }
        const c = pickOne(colors)   // c is a color string
        // choose shape type and a color (color can be independent)
        return { shape: s.type, color: c }
      }),
    []
  )

  // options shown to the user (randomized each session)
  const options = useMemo<Step[]>(
    () =>
      shuffleArray(
        Array.from({ length: 6 }, (_, i) => {
          const s = pickOne(shapes)
          const c = pickOne(colors)
          return { shape: s.type, color: c }
        })
      ),
    []
  )

  const [input, setInput] = useState<Step[]>([])
  const [message, setMessage] = useState("")

  function handlePick(opt: Step) {
    const next = [...input, opt]
    setInput(next)

    if (next.length === sequence.length) {
      const correct = sequence.every(
        (s, i) => s.shape === next[i].shape && s.color === next[i].color
      )
      setMessage(correct ? "✅ Correct!" : "❌ Try again")
      setInput([])
      // optionally reshuffle a new sequence after a short delay:
      // (if you want the sequence to change after each try, you can set state here)
    }
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-3">Repeat the sequence</h2>

      <div className="mb-3">
        <div className="text-sm text-gray-600">Watch the sequence:</div>
        <div className="flex gap-2 mt-2">
          {sequence.map((s, i) => (
            <div
              key={i}
              className="px-3 py-2 rounded border text-center"
              style={{ background: s.color }}
            >
              {s.shape}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-3">
        <div className="text-sm text-gray-600">Pick the items in the same order:</div>
        <div className="flex gap-2 flex-wrap mt-2">
          {options.map((opt, i) => (
            <button
              key={`${opt.shape}-${opt.color}-${i}`}
              onClick={() => handlePick(opt)}
              className="px-3 py-2 border rounded"
              style={{ background: opt.color }}
            >
              {opt.shape}
            </button>
          ))}
        </div>
      </div>

      {message && <div className="mt-3 font-medium">{message}</div>}
    </div>
  )
}
