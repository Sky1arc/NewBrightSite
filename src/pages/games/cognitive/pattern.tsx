'use client'
import { useMemo, useState } from 'react'
const patterns = [
  { seq: ['🔴','🔵','🔴','🔵'], answer: '🔴', choices: ['🔴','🟢','🟡'] },
  { seq: ['⭐','⚪','⭐','⚪'], answer: '⭐', choices: ['⭐','⚫','💠'] },
  { seq: ['🟩','🟩','🟨','🟩','🟩','🟨'], answer: '🟩', choices: ['🟩','🟨','🟥'] },
]
export default function Pattern(){
  const [i,setI]=useState(0)
  const p = patterns[i]
  const [picked,setPicked]=useState<string|null>(null)
  const correct = picked===p.answer
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">Pattern Completion</h1>
      <div className="mt-4 flex items-center gap-2 text-3xl">
        {p.seq.map((x,idx)=><span key={idx}>{x}</span>)}
        <span>?</span>
      </div>
      <div className="mt-4 flex gap-3">
        {p.choices.map(c=>(
          <button key={c} onClick={()=>setPicked(c)} className="px-3 py-2 border rounded text-2xl">{c}</button>
        ))}
      </div>
      {picked && (
        <div className="mt-3 p-2 border rounded">
          {correct? 'Correct!' : 'Try again.'}
        </div>
      )}
      {correct && i<patterns.length-1 && (
        <button className="mt-3 px-3 py-2 border rounded" onClick={()=>{setI(i+1); setPicked(null)}}>Next</button>
      )}
    </div>
  )
}
