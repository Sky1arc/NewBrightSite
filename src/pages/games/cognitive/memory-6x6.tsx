'use client'
import { useEffect, useState } from 'react'

function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a }

export default function Memory6x6(){
  const [tiles,setTiles]=useState([])
  const [flipped,setFlipped]=useState([])
  const [matched,setMatched]=useState([])
  const [moves,setMoves]=useState(0)
  const [seconds,setSeconds]=useState(0)
  const [showHint,setShowHint]=useState(false)

  const load=async ()=>{
    const res = await fetch('/api/memory-cards?pairs=18')
    const pairs = await res.json()
    const chosen = pairs.slice(0,18)
    setTiles(shuffle([...chosen, ...chosen])); setFlipped([]); setMatched([]); setMoves(0); setSeconds(0); setShowHint(false)
  }
  useEffect(()=>{ load() },[])

  useEffect(()=>{ const t=setInterval(()=>setSeconds(s=>s+1),1000); return ()=>clearInterval(t) },[])

  const flip=(i)=>{ if(showHint) return; if(flipped.length===2||flipped.includes(i)||matched.includes(i)) return; setFlipped(p=>[...p,i]) }

  useEffect(()=>{
    if(flipped.length===2){
      setMoves(m=>m+1)
      const [a,b]=flipped; const same = tiles[a].id===tiles[b].id
      const t=setTimeout(()=>{ if(same) setMatched(m=>[...m,a,b]); setFlipped([]) }, 400)
      return ()=>clearTimeout(t)
    }
  },[flipped,tiles])

  const all = tiles.length>0 && matched.length===tiles.length

  return (
    <div className="game-full p-4 max-w-6xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Advanced Memory 6x6 (DB)</h1>
        <div className="flex gap-2 items-center">
          <div className="hidden sm:block">Time: {seconds}s</div>
          <div className="hidden sm:block">Moves: {moves}</div>
          <button onClick={()=>{setShowHint(true); setTimeout(()=>setShowHint(false),900)}} className="px-3 py-2 border rounded">Hint</button>
          <button onClick={load} className="px-3 py-2 border rounded">Restart</button>
        </div>
      </div>
      <div className="game-board">
        <div className="grid gap-1" style={{gridTemplateColumns:'repeat(6,1fr)', width:'min(95vh,95vw)'}}>
          {tiles.map((card,i)=>{
            const show = showHint || flipped.includes(i) || matched.includes(i)
            return <button key={i} onClick={()=>flip(i)} className="aspect-square border rounded flex items-center justify-center">{ show ? <img src={card.imageUrl} alt={card.word} className="w-4/5 h-4/5 object-contain" /> : <span className="text-xl sm:text-2xl">❓</span> }</button>
          })}
        </div>
      </div>
      {all && <div className="mt-3 p-2 border rounded bg-green-50 text-center">Fantastic! Completed in {moves} moves and {seconds} seconds.</div>}
    </div>
  )
}
