'use client'
import { useEffect, useState } from 'react'

function ShapeSVG({shape,color}){
  const common = { width:56, height:56 }
  switch(shape){
    case 'circle': return <svg {...common} viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill={color}/></svg>
    case 'triangle': return <svg {...common} viewBox="0 0 100 100"><polygon points="50,15 90,85 10,85" fill={color}/></svg>
    case 'square': return <svg {...common} viewBox="0 0 100 100"><rect x="20" y="20" width="60" height="60" fill={color}/></svg>
    case 'star': return <svg {...common} viewBox="0 0 100 100"><polygon points="50,10 61,39 92,39 66,58 75,89 50,71 25,89 34,58 8,39 39,39" fill={color}/></svg>
    default: return null
  }
}

export default function ColorShapeMatch(){
  const [pieces,setPieces]=useState([])
  const [placed,setPlaced]=useState({})

  const load=async ()=>{ const res = await fetch('/api/shapes?count=4'); const data = await res.json(); setPieces(data); setPlaced({}) }
  useEffect(()=>{ load() },[])

  const onDragStart=(e,id)=> e.dataTransfer.setData('text/plain', id)
  const onDrop=(e,target)=>{ const id=e.dataTransfer.getData('text/plain'); setPlaced(prev=>({...prev,[target]:id})) }
  const done = pieces.length>0 && pieces.every(p=>placed[p.id]===p.id)

  return (
    <div className="game-full p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Color & Shape Match (DB)</h1>
        <button onClick={load} className="px-3 py-2 border rounded">New Set</button>
      </div>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Pieces</h2>
          <div className="flex gap-3 flex-wrap">
            {pieces.map(p=> <div key={p.id} draggable onDragStart={(e)=>onDragStart(e,p.id)} className="w-20 h-20 border rounded flex items-center justify-center cursor-move bg-white"><ShapeSVG shape={p.type} color={p.color} /></div>)}
          </div>
        </div>

        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Targets</h2>
          <div className="grid grid-cols-2 gap-3">
            {pieces.map(p=> <div key={p.id} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(e,p.id)} className="w-24 h-24 border-2 border-dashed rounded flex items-center justify-center">{ placed[p.id] ? <ShapeSVG shape={p.type} color={p.color} /> : <span className="text-xs text-gray-500">{p.color} {p.type}</span> }</div>)}
          </div>
        </div>
      </div>
      {done && <div className="mt-4 p-3 border rounded bg-green-50">Great job! All matched.</div>}
    </div>
  )
}
