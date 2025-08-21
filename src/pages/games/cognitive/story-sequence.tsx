'use client'
import { useState } from 'react'
const story = ['⏰ Wake','🪥 Brush','🍳 Eat','🎒 Pack','🏫 School']
const distractors = ['⚽ Play','🧘 Relax']
export default function StorySequence(){
  const [pool] = useState<string[]>(()=>[...story, ...distractors].sort(()=>Math.random()-0.5))
  const [chosen,setChosen]=useState<string[]>([])

  const add = (s:string)=>{
    if(chosen.includes(s)) return
    setChosen(p=>[...p,s])
  }
  const remove = (i:number)=>{
    const a=[...chosen]; a.splice(i,1); setChosen(a)
  }
  const correct = JSON.stringify(chosen.slice(0,story.length))===JSON.stringify(story)

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold">Story Sequencing (with distractors)</h1>
      <p className="text-sm text-gray-600">Select the 5 steps in order; avoid distractors.</p>

      <div className="mt-4">
        <h2 className="font-semibold">Choices</h2>
        <div className="flex gap-2 flex-wrap mt-2">
          {pool.map((s,i)=>(
            <button key={i} onClick={()=>add(s)} className="px-3 py-2 border rounded">{s}</button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold">Your sequence</h2>
        <div className="space-y-2 mt-2">
          {chosen.map((s,i)=>(
            <div key={i} className="p-3 border rounded flex items-center justify-between">
              <span>{i+1}. {s}</span>
              <button className="px-2 py-1 border rounded" onClick={()=>remove(i)}>Remove</button>
            </div>
          ))}
        </div>
      </div>

      {chosen.length>=story.length && (
        <div className="mt-4 p-2 border rounded">
          {correct? 'Excellent! Correct sequence.' : 'Not quite. Try removing or reordering.'}
        </div>
      )}
    </div>
  )
}
