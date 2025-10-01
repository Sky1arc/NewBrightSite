
import { useEffect, useState } from 'react';
import Leaderboard from './Leaderboard';

export default function SubmitScore({ slug, score }: { slug: string; score: number }){
  const [alias,setAlias] = useState('');
  const [saved,setSaved] = useState(false);

  function save(){
    if(!alias) return;
    const key = 'leaderboard:'+slug;
    const arr = JSON.parse(localStorage.getItem(key) || '[]');
    arr.push({ alias, score, date: new Date().toISOString() });
    arr.sort((a:any,b:any)=> b.score - a.score);
    localStorage.setItem(key, JSON.stringify(arr.slice(0,50)));
    setSaved(true);
  }

  return (
    <div className="mt-6">
      <div className="flex gap-2 items-center">
        <input value={alias} onChange={e=>setAlias(e.target.value)} placeholder="Your initials"
          className="border rounded px-2 py-1"/>
        <button onClick={save} className="px-3 py-1 rounded bg-blue-600 text-white">Save Score</button>
        <span className="text-sm text-gray-500">Score: {score}</span>
      </div>
      {saved && <div className="text-green-600 text-sm mt-1">Saved!</div>}
      <Leaderboard slug={slug} />
    </div>
  );
}
