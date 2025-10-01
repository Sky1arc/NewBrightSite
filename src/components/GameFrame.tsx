
import Link from 'next/link';
import { DECKS, DeckKey } from '../lib/games';

export default function GameFrame({ title, deck, slug, score, children }:
  { title: string; deck: DeckKey; slug: string; score: number; children: any }){
  const list = DECKS[deck];
  const idx = Math.max(0, list.findIndex(g=>g.slug===slug));
  const prev = idx>0? list[idx-1]: null;
  const next = idx<list.length-1? list[idx+1]: null;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-x-2">
          <Link className="px-3 py-1 rounded bg-gray-200" href={`/games/${deck}`}>Back to Deck</Link>
          {prev && <Link className="px-3 py-1 rounded bg-gray-200" href={`/${deck}/${prev.slug}`}>Prev</Link>}
          {next && <Link className="px-3 py-1 rounded bg-gray-200" href={`/${deck}/${next.slug}`}>Next</Link>}
        </div>
        <div className="text-sm text-gray-600">Score: {score}</div>
      </div>
      <h1 className="text-2xl font-semibold">{title}</h1>
      <div className="card p-4 border rounded">{children}</div>
    </div>
  );
}
