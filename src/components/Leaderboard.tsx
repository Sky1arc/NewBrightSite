
import { useEffect, useState } from 'react';

type Entry = { alias: string; score: number; date: string };

export default function Leaderboard({ slug }: { slug: string }){
  const [rows, setRows] = useState<Entry[]>([]);

  useEffect(()=>{
    const raw = localStorage.getItem('leaderboard:'+slug);
    setRows(raw ? JSON.parse(raw) as Entry[] : []);
  }, [slug]);

  return (
    <div className="mt-4 border rounded p-3">
      <div className="font-semibold mb-2">Leaderboard</div>
      {rows.length===0 && <div className="text-sm text-gray-500">No scores yet.</div>}
      <ol className="space-y-1">
        {rows.slice(0,10).map((r,i)=>(
          <li key={i} className="flex justify-between">
            <span>{i+1}. {r.alias}</span>
            <span>{r.score}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
