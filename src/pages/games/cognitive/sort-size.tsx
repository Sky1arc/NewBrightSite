'use client'
import { useEffect, useState } from 'react'

export default function SortSize(){
  const [items,setItems]=useState([])
  const [bins,setBins]=useState({ big:[], small:[] })

  const fetchItems=async ()=>{
    const res = await fetch('/api/sorting-objects?categories=big,small&size=6')
    const data = await res.json()
    setItems(data)
    setBins({ big:[], small:[] })
  }
  useEffect(()=>{ fetchItems() },[])

  const onDragStart=(e,id)=> e.dataTransfer.setData('text/plain', id)
  const onDrop=(e,bin)=>{ const id=e.dataTransfer.getData('text/plain'); if(!id) return; setBins(prev=>({...prev,[bin]:Array.from(new Set([...(prev[bin]||[]),id]))})) }
  const reset=()=> fetchItems()
  const done = items.length>0 && items.every(i=>bins[i.category]?.includes(i.id))

  return (
    <div className="game-full p-4 max-w-5xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sorting: Big vs Small (DB)</h1>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
      </div>
      <div className="mt-4 flex flex-col lg:flex-row gap-4">
        <div className="flex-1 border rounded p-3">
          <h2 className="font-semibold mb-2">Objects</h2>
          <div className="flex gap-2 flex-wrap">
            {items.map(it=>(
              <div key={it.id} draggable onDragStart={(e)=>onDragStart(e,it.id)} className="w-14 h-14 sm:w-16 sm:h-16 border rounded flex flex-col items-center justify-center bg-white cursor-move">
                <div className="w-10 h-10 bg-gray-200 rounded mb-1 overflow-hidden"><img src={it.imageUrl} alt={it.name} className="w-full h-full object-cover" /></div>
                <span className="text-[10px] leading-tight">{it.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {(['big','small']).map(bin=>(
            <div key={bin} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(e,bin)} className="w-40 h-40 sm:w-44 sm:h-44 border-2 border-dashed rounded p-2 bg-gray-50">
              <div className="font-semibold capitalize">{bin}</div>
              <div className="flex gap-2 flex-wrap mt-2">
                {(bins[bin]||[]).map(id=>{ const it = items.find(i=>i.id===id); if(!it) return null; return <div key={id} className="w-10 h-10 border rounded overflow-hidden"><img src={it.imageUrl} alt={it.name} /></div> })}
              </div>
            </div>
          ))}
        </div>
      </div>
      {done && <div className="mt-3 p-2 border rounded bg-green-50">Excellent! Everything is sorted.</div>}
    </div>
  )
}
