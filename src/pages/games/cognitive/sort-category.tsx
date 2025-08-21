'use client'
import { useEffect, useState } from 'react'

export default function SortCategory(){
  const [items,setItems]=useState([])
  const [bins,setBins]=useState({})
  const [cats,setCats]=useState([])

  const fetchItems = async ()=>{
    const res = await fetch('/api/sorting-objects?size=9')
    const data = await res.json()
    setItems(data)
    const categories = Array.from(new Set(data.map(d=>d.category)))
    setCats(categories)
    setBins(Object.fromEntries(categories.map(c=>[c,[]])))
  }

  useEffect(()=>{ fetchItems() },[])

  const onDragStart=(e,id)=> e.dataTransfer.setData('text/plain', id)
  const onDrop=(e,cat)=>{ const id=e.dataTransfer.getData('text/plain'); if(!id) return; setBins(prev=>({...prev,[cat]:Array.from(new Set([...(prev[cat]||[]),id]))})) }
  const reset=()=> fetchItems()
  const done = items.length>0 && items.every(it=>bins[it.category]?.includes(it.id))

  return (
    <div className="game-full p-4 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Sorting by Category (DB)</h1>
        <button onClick={reset} className="px-3 py-2 border rounded">Reset</button>
      </div>
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 border rounded p-3">
          <h2 className="font-semibold mb-2">Objects</h2>
          <div className="flex gap-2 flex-wrap">
            {items.map(it => (
              <div key={it.id} draggable onDragStart={(e)=>onDragStart(e,it.id)} className="w-16 h-16 border rounded flex flex-col items-center justify-center bg-white cursor-move">
                <div className="w-10 h-10 bg-gray-200 rounded mb-1 overflow-hidden"><img src={it.imageUrl} alt={it.name} className="w-full h-full object-cover" /></div>
                <span className="text-[10px] leading-tight">{it.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
          {cats.map(cat => (
            <div key={cat} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>onDrop(e, cat)} className="w-40 h-40 sm:w-44 sm:h-44 border-2 border-dashed rounded p-2 bg-gray-50">
              <div className="font-semibold">{cat}</div>
              <div className="flex gap-2 flex-wrap mt-2">
                {(bins[cat]||[]).map(id=>{
                  const it = items.find(i=>i.id===id); if(!it) return null
                  return <div key={id} className="w-10 h-10 border rounded overflow-hidden"><img src={it.imageUrl} alt={it.name} /></div>
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      {done && <div className="mt-3 p-2 border rounded bg-green-50">Awesome! Correct categories.</div>}
    </div>
  )
}
