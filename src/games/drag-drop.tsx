// src/games/drag-drop.tsx
"use client"
import { useState } from "react"

export default function DragDrop() {
  const [message, setMessage] = useState("")
  const [dropped, setDropped] = useState(false)

  return (
    <div className="p-6 text-center">
      <h2 className="text-2xl font-semibold mb-4">Drag the box into the target!</h2>
      <div
        className="inline-block p-8 border-2 border-dashed border-gray-400 rounded-lg"
        onDrop={() => {
          setDropped(true)
          setMessage("✅ Great job!")
        }}
        onDragOver={(e) => e.preventDefault()}
        style={{ minWidth: 200, minHeight: 200 }}
      >
        {dropped ? (
          <p className="text-green-600">Box placed!</p>
        ) : (
          <p className="text-gray-500">Drop here</p>
        )}
      </div>

      <div className="mt-6">
        <div
          draggable
          onDragStart={() => setMessage("")}
          className="inline-block w-16 h-16 bg-blue-500 rounded-md cursor-grab"
        />
      </div>
      <p className="mt-4">{message}</p>
    </div>
  )
}
