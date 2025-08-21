import type { NextApiRequest, NextApiResponse } from 'next'
import { prisma } from '@/lib/prisma'

function sample(arr, n){
  const a=[...arr]
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]}
  return a.slice(0, n)
}

export default async function handler(req, res){
  const { pairs='8' } = req.query
  const all = await prisma.memoryCard.findMany()
  const p = Math.min(parseInt(String(pairs),10)||8, Math.floor(all.length/2))
  const chosen = sample(all, p)
  res.status(200).json(chosen)
}
