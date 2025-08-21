'use client'
import { useEffect, useState } from 'react'

function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] } return a }

export default function Memory2x2(){
  const [tiles,setTiles]=useState([])
  const [flipped,setFlipped]=useState([])
  const [matched,setMatched]=useState([])
  const [moves,setMoves]=useState(0)

  const load=async ()=>{
    const res = await fetch('/api/memory-cards?pairs=2')
    const pairs = await res.json()
    setTiles(shuffle([...pairs, ...pairs])); setFlipped([]); setMatched([]); setMoves(0)
  }
  useEffect(()=>{ load() },[])

  const flip=(i)=>{ if(flipped.length===2||flipped.includes(i)||matched.includes(i)) return; setFlipped(p=>[...p,i]) }

  useEffect(()=>{
    if(flipped.length===2){
      setMoves(m=>m+1)
      const [a,b]=flipped; const same = tiles[a].id===tiles[b].id
      const t=setTimeout(()=>{ if(same) setMatched(m=>[...m,a,b]); setFlipped([]) }, 600)
      return ()=>clearTimeout(t)
    }
  },[flipped,tiles])

  const all = tiles.length>0 && matched.length===tiles.length

  return (
    <div className="game-full p-4 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Memory 2x2 (DB)</h1>
        <button onClick={load} className="px-3 py-2 border rounded">Restart</button>
      </div>
      <div className="game-board">
        <div className="grid gap-3" style={{gridTemplateColumns:'repeat(2,1fr)', width:'min(80vh,80vw)'}}>
          {tiles.map((card,i)=>{
            const show = flipped.includes(i)||matched.includes(i)
            return <button key={i} onClick={()=>flip(i)} className="aspect-square border rounded flex items-center justify-center">{ show ? <img src={card.imageUrl} alt={card.word} className="w-4/5 h-4/5 object-contain" /> : <span className="text-4xl">❓</span> }</button>
          })}
        </div>
      </div>
      <div className="text-center">Moves: {moves}</div>
      {all && <div className="mt-2 p-2 border rounded text-center">Nice! Completed in {moves} moves.</div>}
    </div>
  )
}
