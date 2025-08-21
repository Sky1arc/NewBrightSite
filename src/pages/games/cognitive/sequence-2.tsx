'use client'
import { useEffect, useState } from 'react'

export default function Sequence2(){
  const [scenario,setScenario]=useState(null)
  const [order,setOrder]=useState([])

  const load=async ()=>{
    let res = await fetch('/api/sequences?steps=2')
    let data = await res.json()
    if(!data){ res = await fetch('/api/sequences'); data = await res.json() }
    if(data){ const steps = data.steps.slice(0,2); setScenario(data); setOrder([...steps].sort(()=>Math.random()-0.5)) }
  }
  useEffect(()=>{ load() },[])

  const move=(from,to)=>{ const a=[...order]; const [x]=a.splice(from,1); a.splice(to,0,x); setOrder(a) }
  const reset=()=> load()
  const ok = scenario && JSON.stringify(order)===JSON.stringify(scenario.steps.slice(0,2))

  return (
    <div className="game-full p-4 max-w-xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sequence Builder (2-step · DB)</h1>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
      </div>
      {scenario && <p className="text-sm text-gray-600">Scenario: {scenario.title}</p>}
      <div className="mt-4 space-y-2">
        {order.map((s,i)=> <div key={s} className="p-3 border rounded flex items-center justify-between"><span>{i+1}. {s}</span><div className="space-x-2"><button className="px-2 py-1 border rounded" onClick={()=>i>0&&move(i,i-1)}>↑</button><button className="px-2 py-1 border rounded" onClick={()=>i<order.length-1&&move(i,i+1)}>↓</button></div></div>)}
      </div>
      {ok && <div className="mt-3 p-2 border rounded bg-green-50">Great! Correct order.</div>}
    </div>
  )
}
